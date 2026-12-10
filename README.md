# SAPHYR TOURS AFRICA - Système de Réservation de Vol

Un système simple de réservation de vol avec notification par email.

## Fonctionnalités

- Formulaire de réservation avec toutes les informations nécessaires
- Envoi d'email de confirmation
- Design responsive
- Déploiement simplifié avec Docker

## Développement local

### Prérequis

- Node.js 18+
- npm

### Installation

1. Installer les dépendances :
```bash
npm install
cd frontend
npm install
cd ..
```

2. Configurer les variables d'environnement :
Copier `.env.example` en `.env` et remplir les informations SMTP

3. Build le frontend :
```bash
cd frontend
npm run build
cd ..
```

4. Lancer le serveur :
```bash
npm run dev:backend
```

Le site sera accessible sur `http://localhost:8080` (ou le port configuré dans `.env`)

## Déploiement avec Docker

### Prérequis

- Docker installé
- Un nom de domaine (pour HTTPS)

### Déploiement simple (HTTP)

1. Créez un fichier `.env` avec vos paramètres SMTP
2. Build l'image Docker :
```bash
docker build -t saphyr-reservation .
```
3. Lancez le conteneur :
```bash
docker run -d -p 80:8080 --env-file .env --name saphyr-app saphyr-reservation
```

Le site sera accessible sur le port 80 de votre machine (qui redirige vers le port 8080 du conteneur) !

### Déploiement sécurisé (HTTPS) avec Nginx et Let's Encrypt

Pour HTTPS, la méthode la plus simple est d'utiliser Nginx comme reverse proxy avec Let's Encrypt pour le certificat SSL gratuit.

1. Installez Nginx et Certbot sur votre serveur
2. Configurez Nginx pour rediriger HTTP vers HTTPS et proxy vers votre conteneur Docker
3. Obtenez un certificat SSL avec Certbot
4. Lancez votre conteneur sur le port 3000 (par exemple) et configurez Nginx pour proxy :3000

Exemple de configuration Nginx (à adapter) :
```nginx
server {
    listen 80;
    server_name votre-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name votre-domain.com;

    ssl_certificate /etc/letsencrypt/live/votre-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/votre-domain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Pour arrêter le conteneur :
```bash
docker stop saphyr-app
docker rm saphyr-app
```

## Configuration SMTP

### Pour tester gratuitement avec Ethereal
1. Allez sur [https://ethereal.email/](https://ethereal.email/)
2. Cliquez sur "Create Ethereal Account"
3. Copiez les informations SMTP affichées
4. Mettez-les dans votre fichier `.env`

Les emails envoyés seront visibles sur la page "Messages" de votre compte Ethereal !

### Pour un usage en production (Mailu)
Pour l'envoi d'email avec votre compte professionnel Mailu (`noreply@saphyrtours.africa`), configurez ces variables dans `.env` :
- `SMTP_HOST` : hôte du serveur Mailu (ex: `mail.saphyrtours.africa`)
- `SMTP_PORT` : `465` (SSL/TLS, recommandé) ou `587` (STARTTLS) — *(ne pas utiliser le port IMAP 993 qui sert uniquement à la réception)*
- `SMTP_USER` : `noreply@saphyrtours.africa`
- `SMTP_PASS` : mot de passe du compte Mailu
- `MAIL_FROM_NAME` : nom affiché de l'expéditeur (ex: `Saphyr Tours Africa`)
- `MAIL_FROM_EMAIL` : adresse d'expéditeur (ex: `noreply@saphyrtours.africa`)
- `MAIL_RECIPIENT` : email qui recevra les réservations (ex: `reservation@saphyrtours.africa`)

## Informations de contact

- Lomé, Togo : Avenou, en face de la banque UTB
- Abidjan, Côte d'Ivoire : Cocody, Riviera Palmeraie (Rond-point St-Viateur)
- Téléphone : +228 9287 8585 / +225 05 45 55 28 28
- Email : contact@saphyrtours.africa

---
Développé par Christian
