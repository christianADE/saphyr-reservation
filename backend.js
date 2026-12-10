const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();

const REQUIRED_ENV = [
  'PORT',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'MAIL_FROM_NAME',
  'MAIL_FROM_EMAIL',
  'MAIL_RECIPIENT',
];

function getMissingEnv() {
  return REQUIRED_ENV.filter((key) => !process.env[key]);
}

const PORT = Number(process.env.PORT);

app.set('trust proxy', 1);
app.use(cors());
app.use(express.json({ limit: '16kb' }));

// ==================== ANTI-BOT & SÉCURITÉ ====================
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5; // max 5 réservations / 15 min par IP
const MIN_FILL_TIME_MS = 3000; // un humain met au moins 3 secondes
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

// Nettoyage périodique de la mémoire des IPs
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of ipRequests.entries()) {
    const fresh = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) ipRequests.delete(ip);
    else ipRequests.set(ip, fresh);
  }
}, RATE_LIMIT_WINDOW_MS).unref();

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanHeader(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

const URL_PATTERN = /(https?:\/\/|www\.|<a\s|\[url=)/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function createMailTransporter() {
  const port = Number(process.env.SMTP_PORT);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    requireTLS: !secure && port === 587,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: process.env.SMTP_REJECT_UNAUTHORIZED !== 'false',
    },
  });
}

// Route API d'abord
app.post('/api/reservation', async (req, res) => {
  try {
    const missing = getMissingEnv();
    if (missing.length > 0) {
      throw new Error(`Variables manquantes dans .env : ${missing.join(', ')}`);
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const {
      nom,
      prenom,
      parcours,
      dateVol,
      telephone,
      email,
      dateNaissance,
      numeroPasseport,
      dateExpirationPasseport,
      parcoursRetour,
      dateRetour,
      website,
      _loadedAt,
    } = req.body || {};

    // 1. Honeypot : si rempli, c'est un bot -> faux succès silencieux sans envoyer de mail
    if (website && String(website).trim() !== '') {
      console.warn(`[ANTI-BOT] Honeypot déclenché depuis ${clientIp}`);
      return res.status(201).json({ success: true, message: 'Réservation envoyée par email avec succès' });
    }

    // 2. Délai minimum humain (soumission < 3s ou timestamp absent/invalide)
    const loadedAt = Number(_loadedAt);
    const elapsed = Date.now() - loadedAt;
    if (!loadedAt || Number.isNaN(loadedAt) || elapsed < MIN_FILL_TIME_MS || elapsed > 24 * 60 * 60 * 1000) {
      console.warn(`[ANTI-BOT] Soumission trop rapide ou invalide (${elapsed}ms) depuis ${clientIp}`);
      return res.status(201).json({ success: true, message: 'Réservation envoyée par email avec succès' });
    }

    // 3. Limitation de fréquence par IP
    if (isRateLimited(clientIp)) {
      console.warn(`[ANTI-BOT] Rate limit atteint pour ${clientIp}`);
      return res.status(429).json({ error: 'Trop de demandes. Veuillez réessayer dans quelques minutes.' });
    }

    // 4. Validation basique & blocage des liens spam dans les champs texte
    const requiredFields = [nom, prenom, parcours, dateVol, telephone, email, dateNaissance, numeroPasseport, dateExpirationPasseport];
    if (requiredFields.some((v) => !v || String(v).trim() === '')) {
      return res.status(400).json({ error: 'Tous les champs obligatoires doivent être renseignés.' });
    }

    if (!EMAIL_PATTERN.test(String(email).trim())) {
      return res.status(400).json({ error: 'Adresse e-mail invalide.' });
    }

    const textFields = [nom, prenom, parcours, parcoursRetour, telephone, numeroPasseport].filter(Boolean);
    if (textFields.some((v) => String(v).length > 150 || URL_PATTERN.test(String(v)))) {
      console.warn(`[ANTI-BOT] Contenu suspect/URL bloqué depuis ${clientIp}`);
      return res.status(201).json({ success: true, message: 'Réservation envoyée par email avec succès' });
    }

    const transport = createMailTransporter();
    const fromName = process.env.MAIL_FROM_NAME;
    const fromEmail = process.env.MAIL_FROM_EMAIL;
    const recipient = process.env.MAIL_RECIPIENT;

    const safe = {
      nom: escapeHtml(String(nom).trim()),
      prenom: escapeHtml(String(prenom).trim()),
      dateNaissance: escapeHtml(String(dateNaissance).trim()),
      email: escapeHtml(String(email).trim()),
      telephone: escapeHtml(String(telephone).trim()),
      numeroPasseport: escapeHtml(String(numeroPasseport).trim()),
      dateExpirationPasseport: escapeHtml(String(dateExpirationPasseport).trim()),
      parcours: escapeHtml(String(parcours).trim()),
      dateVol: escapeHtml(String(dateVol).trim()),
      parcoursRetour: parcoursRetour ? escapeHtml(String(parcoursRetour).trim()) : '',
      dateRetour: dateRetour ? escapeHtml(String(dateRetour).trim()) : '',
    };

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #6B4BAA, #A98DD8); padding: 24px; text-align: center;">
          <h1 style="color: #F78524; margin: 0; font-size: 1.5rem; letter-spacing: 2px;">SAPHYR TOURS AFRICA</h1>
          <p style="color: rgba(255,255,255,0.85); margin: 6px 0 0; font-size: 0.9rem;">Nouvelle Réservation de Vol</p>
        </div>

        <div style="padding: 28px 32px;">
          <h2 style="color: #6B4BAA; border-bottom: 2px solid #F78524; padding-bottom: 8px; font-size: 1rem; text-transform: uppercase; letter-spacing: 1px;">
            Informations personnelles
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; color: #666; width: 40%;">Nom</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.nom}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Prénom</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.prenom}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Date de naissance</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.dateNaissance}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.email}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Téléphone</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.telephone}</td></tr>
          </table>

          <h2 style="color: #6B4BAA; border-bottom: 2px solid #F78524; padding-bottom: 8px; font-size: 1rem; text-transform: uppercase; letter-spacing: 1px;">
            Documents de voyage
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; color: #666; width: 40%;">Numéro de passeport</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.numeroPasseport}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Date d'expiration</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.dateExpirationPasseport}</td></tr>
          </table>

          <h2 style="color: #6B4BAA; border-bottom: 2px solid #F78524; padding-bottom: 8px; font-size: 1rem; text-transform: uppercase; letter-spacing: 1px;">
            Détails du vol
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr><td style="padding: 8px 0; color: #666; width: 40%;">Parcours</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.parcours}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Date du vol</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.dateVol}</td></tr>
            ${safe.parcoursRetour ? `
              <tr><td style="padding: 8px 0; color: #666; width: 40%;">Parcours retour</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.parcoursRetour}</td></tr>
              <tr><td style="padding: 8px 0; color: #666;">Date du retour</td><td style="padding: 8px 0; font-weight: 600; color: #222;">${safe.dateRetour}</td></tr>
            ` : ''}
          </table>
        </div>

        <div style="background: #f8f7ff; padding: 16px 32px; text-align: center; border-top: 1px solid #e0e0e0;">
          <p style="color: #888; font-size: 0.8rem; margin: 0;">
            Saphyr Tours Africa &mdash; Ce message a été généré automatiquement depuis le formulaire de réservation.
          </p>
        </div>
      </div>
    `;

    console.log("Tentative d'envoi d'email via SMTP :");
    console.log("- SMTP_HOST:", process.env.SMTP_HOST);
    console.log("- SMTP_PORT:", Number(process.env.SMTP_PORT));
    console.log("- FROM:", `"${fromName}" <${fromEmail}>`);
    console.log("- TO:", recipient);

    await transport.sendMail({
      from: { name: fromName, address: fromEmail },
      to: recipient,
      replyTo: { name: cleanHeader(`${prenom} ${nom}`), address: cleanHeader(email) },
      subject: cleanHeader(`Nouvelle réservation - ${prenom} ${nom} | ${parcours}`),
      html,
    });

    console.log("Email envoyé avec succès !");
    res.status(201).json({ success: true, message: 'Réservation envoyée par email avec succès' });
  } catch (err) {
    console.error("Erreur détaillée :", err);
    res.status(500).json({ error: "Erreur lors de l'envoi de l'email. Veuillez réessayer.", details: err.message });
  }
});

// Ensuite, servir le frontend static
app.use(express.static(path.join(__dirname, 'frontend/dist')));

// Toutes les autres routes renvoient index.html (pour le routing SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/dist', 'index.html'));
});

const missingAtStartup = getMissingEnv();
if (missingAtStartup.length > 0) {
  console.error(`Configuration .env incomplète. Variables manquantes : ${missingAtStartup.join(', ')}`);
  process.exit(1);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur en cours d'exécution sur http://0.0.0.0:${PORT}`);

  createMailTransporter()
    .verify()
    .then(() => {
      console.log(`Connexion SMTP prête (${process.env.SMTP_HOST}:${process.env.SMTP_PORT})`);
    })
    .catch((err) => {
      console.error('Erreur de vérification SMTP au démarrage :', err.message);
    });
});
