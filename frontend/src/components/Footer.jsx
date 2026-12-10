import logo from "../assets/logo.png";

const SITE_URL = "https://www.saphyrtours.africa";

const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="footer-icon-accent"
    aria-hidden="true"
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="footer-icon-accent"
    aria-hidden="true"
  >
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </svg>
);

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="footer-icon-accent"
    aria-hidden="true"
  >
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="#25D366"
    style={{ flexShrink: 0 }}
    aria-hidden="true"
  >
    <path d="M12.004 0C5.385 0 0 5.385 0 12.004c0 2.112.553 4.173 1.604 5.993L0 24l6.166-1.579A11.956 11.956 0 0 0 12.004 24c6.618 0 12.004-5.385 12.004-12.004C24.008 5.385 18.622 0 12.004 0zm0 21.996h-.002c-1.802 0-3.568-.484-5.114-1.401l-.367-.218-3.803.997 1.015-3.708-.239-.38a9.948 9.948 0 0 1-1.523-5.28c0-5.516 4.49-10.006 10.01-10.006 2.67 0 5.182 1.04 7.07 2.928 1.888 1.889 2.927 4.4 2.927 7.072 0 5.517-4.49 10.006-10.007 10.006zm5.468-7.614c-.301-.15-1.78-.878-2.056-.979-.275-.1-.476-.15-.676.15-.2.301-.777.979-.953 1.179-.175.201-.351.226-.652.075s-1.272-.469-2.424-1.496c-.896-.799-1.501-1.787-1.677-2.088-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.176.201-.301.302-.502.1-.201.05-.376-.025-.526-.075-.151-.677-1.631-.928-2.235-.244-.588-.493-.508-.677-.517-.175-.008-.376-.01-.577-.01s-.527.075-.802.376c-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.229 3.109.15.201 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.721.229 1.377.197 1.896.119.578-.086 1.78-.728 2.031-1.43.251-.703.251-1.305.175-1.43-.075-.126-.276-.201-.577-.352z" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-grid">
          {/* Colonne 1 : Marque & Réseaux */}
          <div>
            <a href={SITE_URL} className="footer-logo-wrap" aria-label="Saphyr Tours Africa">
              <img src={logo} alt="Saphyr Tours Africa" className="footer-logo-img" />
            </a>
            <p className="footer-desc">
              Votre agence de voyage de référence en Côte d&apos;Ivoire et au Togo. Billetterie,
              hôtels, assurance, assistance VIP, tourisme et plus encore.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/saphyr_tours_africa/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-link"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/SaphyrTourSarl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social-link"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.tiktok.com/@saphyr_tours_africa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="footer-social-link"
              >
                <TikTokIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/saphyr-tours-africa-sta-80235629b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-link"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              <li><a href={`${SITE_URL}/`}>Accueil</a></li>
              <li><a href={`${SITE_URL}/a-propos`}>À propos</a></li>
              <li><a href={`${SITE_URL}/nos-services`}>Nos services</a></li>
              <li><a href={`${SITE_URL}/formations`}>Formations</a></li>
              <li>
                <a href={`${SITE_URL}/formations/agent-de-voyage`} className="footer-link-highlight">
                  <GraduationCapIcon /> Espace Étudiant (Cours)
                </a>
              </li>
              <li><a href={`${SITE_URL}/tourisme`}>Destinations</a></li>
              <li><a href={`${SITE_URL}/contact`}>Contact</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Nos agences */}
          <div>
            <h3 className="footer-heading">Nos agences</h3>
            <div className="footer-agencies">
              <div>
                <p className="footer-agency-title">Abidjan, Côte d&apos;Ivoire</p>
                <p className="footer-agency-row">
                  <MapPinIcon />
                  <span>Cocody, Riviera Palmeraie (Rond-point St-Viateur)</span>
                </p>
                <p className="footer-agency-row center">
                  <PhoneIcon />
                  <a href="tel:+2250545552828">+225 05 45 55 28 28</a>
                </p>
                <p className="footer-agency-row center">
                  <MailIcon />
                  <a href="mailto:reservation@saphyrtours.africa">reservation@saphyrtours.africa</a>
                </p>
                <p className="footer-agency-row center">
                  <WhatsAppIcon />
                  <a
                    href="https://wa.me/2250545552828?text=Bonjour%20Saphyr%20Tours%20Africa%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20services%20voyage."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-whatsapp-link"
                  >
                    WhatsApp Abidjan
                  </a>
                </p>
              </div>

              <div>
                <p className="footer-agency-title">Lomé, Togo</p>
                <p className="footer-agency-row">
                  <MapPinIcon />
                  <span>Avenou, en face de la banque UTB</span>
                </p>
                <p className="footer-agency-row center">
                  <PhoneIcon />
                  <a href="tel:+22892878585">+228 9287 8585</a>
                </p>
                <p className="footer-agency-row center">
                  <MailIcon />
                  <a href="mailto:contact@saphyrtours.africa">contact@saphyrtours.africa</a>
                </p>
                <p className="footer-agency-row center">
                  <WhatsAppIcon />
                  <a
                    href="https://wa.me/22892878585?text=Bonjour%20Saphyr%20Tours%20Africa%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20vos%20services%20voyage."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-whatsapp-link"
                  >
                    WhatsApp Lomé
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Colonne 4 : Nos services */}
          <div>
            <h3 className="footer-heading">Nos services</h3>
            <ul className="footer-links">
              <li><a href={`${SITE_URL}/nos-services/reservation-billetterie`}>Réservation &amp; Billetterie</a></li>
              <li><a href={`${SITE_URL}/nos-services/reservation-hotel`}>Réservation Hôtel</a></li>
              <li><a href={`${SITE_URL}/nos-services/assistance-vip`}>Assistance VIP</a></li>
              <li><a href={`${SITE_URL}/nos-services/assurance-voyage`}>Assurance Voyage</a></li>
              <li><a href={`${SITE_URL}/nos-services/tourisme`}>Tourisme &amp; Circuits</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {year} Saphyr Tours Africa. Tous droits réservés.</p>
          <div className="footer-legal-links">
            <a href={`${SITE_URL}/mentions-legales`}>Mentions légales</a>
            <a href={`${SITE_URL}/politique-de-confidentialite`}>Politique de confidentialité</a>
            <a href={`${SITE_URL}/conditions-generales`}>Conditions générales de vente (CGV)</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
