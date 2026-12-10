import { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Couleurs de la marque
const COLORS = {
  purple: "#6B4BAA",
  purpleLight: "#A98DD8",
  orange: "#F78524",
};

const initialForm = {
  nom: "",
  prenom: "",
  parcours: "",
  dateVol: "",
  telephone: "",
  email: "",
  dateNaissance: "",
  numeroPasseport: "",
  dateExpirationPasseport: "",
  parcoursRetour: "",
  dateRetour: "",
};

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="white" viewBox="0 0 16 16">
    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
  </svg>
);

const ListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
  </svg>
);

function SectionTitle({ children }) {
  return (
    <h6
      style={{
        color: COLORS.purple,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: 1,
        fontSize: "0.78rem",
        marginBottom: 16,
        borderBottom: `2px solid ${COLORS.orange}`,
        paddingBottom: 8,
      }}
    >
      {children}
    </h6>
  );
}

function FieldLabel({ children }) {
  return (
    <label
      style={{
        display: "block",
        color: "#3b3847",
        fontSize: "0.86rem",
        fontWeight: 600,
        marginBottom: 6,
      }}
    >
      {children}
    </label>
  );
}

function App() {
  const [form, setForm] = useState(initialForm);
  const [tripType, setTripType] = useState("oneway");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [website, setWebsite] = useState("");
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now());

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const payload = {
      ...form,
      website,
      _loadedAt: formLoadedAt,
    };
    if (tripType === "oneway") {
      delete payload.parcoursRetour;
      delete payload.dateRetour;
    }

    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setError("Trop de tentatives détectées. Veuillez patienter quelques minutes avant de réessayer.");
        return;
      }

      if (!res.ok) throw new Error("Erreur");

      setSubmitted(true);
      setForm(initialForm);
      setTripType("oneway");
      setWebsite("");
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewReservation = () => {
    setSubmitted(false);
    setFormLoadedAt(Date.now());
  };

  return (
    <>
      <Header submitted={submitted} />

      <main id="reservation-form" className="main-content">
        {submitted ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                maxWidth: 600,
                width: "100%",
                background: "white",
                borderRadius: 20,
                boxShadow: "0 16px 48px rgba(20, 18, 28, 0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${COLORS.purple} 0%, ${COLORS.purpleLight} 100%)`,
                  padding: "44px 32px 36px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: 84,
                    height: 84,
                    background: "rgba(255,255,255,0.16)",
                    border: "3px solid rgba(255,255,255,0.55)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 18px",
                  }}
                >
                  <CheckIcon />
                </div>
                <h2 style={{ color: "white", fontWeight: 700, margin: 0, fontSize: "1.8rem" }}>
                  Réservation envoyée !
                </h2>
                <p style={{ color: "rgba(255,255,255,0.88)", marginTop: 10, marginBottom: 0, fontSize: "0.96rem" }}>
                  Votre demande a bien été transmise à notre équipe.
                </p>
              </div>

              <div style={{ padding: "32px 36px" }}>
                <div
                  style={{
                    background: "#f8f7ff",
                    border: `1px solid ${COLORS.purpleLight}`,
                    borderRadius: 14,
                    padding: "20px 24px",
                    marginBottom: 26,
                  }}
                >
                  <p style={{ color: "#444", margin: 0, lineHeight: 1.7, fontSize: "0.94rem" }}>
                    Merci pour votre confiance. Notre équipe va traiter votre demande et vous contactera
                    dans les meilleurs délais.
                  </p>
                </div>

                <button
                  onClick={handleNewReservation}
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
                    color: "white",
                    borderRadius: 12,
                    fontWeight: 700,
                    border: "none",
                    fontSize: "0.98rem",
                    cursor: "pointer",
                    boxShadow: "0 4px 15px rgba(107,75,170,0.25)",
                  }}
                >
                  Faire une nouvelle réservation
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                maxWidth: 820,
                width: "100%",
                background: "white",
                borderRadius: 20,
                boxShadow: "0 16px 48px rgba(20, 18, 28, 0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${COLORS.orange} 0%, #e07012 100%)`,
                  padding: "20px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: 12,
                    padding: "10px 12px",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ListIcon />
                </div>
                <div>
                  <h5 style={{ color: "white", fontWeight: 700, margin: 0, fontSize: "1.1rem" }}>
                    Formulaire de Réservation
                  </h5>
                  <small style={{ color: "rgba(255,255,255,0.88)", fontSize: "0.82rem" }}>
                    Tous les champs marqués d&apos;un * sont obligatoires
                  </small>
                </div>
              </div>

              <div style={{ padding: "28px" }}>
                <form onSubmit={handleSubmit}>
                  {/* Champ piège anti-bot invisible pour les humains */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      width: "1px",
                      height: "1px",
                      overflow: "hidden",
                      opacity: 0,
                      pointerEvents: "none",
                    }}
                  >
                    <label htmlFor="website">Site web</label>
                    <input
                      id="website"
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="new-password"
                    />
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <SectionTitle>Informations personnelles</SectionTitle>
                    <div className="form-grid-2">
                      <div>
                        <FieldLabel>Nom *</FieldLabel>
                        <input
                          type="text"
                          name="nom"
                          value={form.nom}
                          onChange={handleChange}
                          placeholder="Votre nom de famille"
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Prénom *</FieldLabel>
                        <input
                          type="text"
                          name="prenom"
                          value={form.prenom}
                          onChange={handleChange}
                          placeholder="Votre prénom"
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Date de naissance *</FieldLabel>
                        <input
                          type="date"
                          name="dateNaissance"
                          value={form.dateNaissance}
                          onChange={handleChange}
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Adresse e-mail *</FieldLabel>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="exemple@email.com"
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Numéro de téléphone *</FieldLabel>
                        <input
                          type="tel"
                          name="telephone"
                          value={form.telephone}
                          onChange={handleChange}
                          placeholder="+228 92 XX XX XX"
                          required
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <SectionTitle>Documents de voyage</SectionTitle>
                    <div className="form-grid-2">
                      <div>
                        <FieldLabel>Numéro de passeport *</FieldLabel>
                        <input
                          type="text"
                          name="numeroPasseport"
                          value={form.numeroPasseport}
                          onChange={handleChange}
                          placeholder="Ex : AB1234567"
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Date d&apos;expiration du passeport *</FieldLabel>
                        <input
                          type="date"
                          name="dateExpirationPasseport"
                          value={form.dateExpirationPasseport}
                          onChange={handleChange}
                          required
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <SectionTitle>Type de voyage</SectionTitle>
                    <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: "0.92rem", fontWeight: 500 }}>
                        <input
                          type="radio"
                          name="tripType"
                          value="oneway"
                          checked={tripType === "oneway"}
                          onChange={(e) => setTripType(e.target.value)}
                        />
                        Aller simple
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: "0.92rem", fontWeight: 500 }}>
                        <input
                          type="radio"
                          name="tripType"
                          value="roundtrip"
                          checked={tripType === "roundtrip"}
                          onChange={(e) => setTripType(e.target.value)}
                        />
                        Aller-retour
                      </label>
                    </div>
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <SectionTitle>Détails du vol</SectionTitle>
                    <div className="form-grid-2">
                      <div>
                        <FieldLabel>Parcours *</FieldLabel>
                        <input
                          type="text"
                          name="parcours"
                          value={form.parcours}
                          onChange={handleChange}
                          placeholder="Ex : Lomé - Paris"
                          required
                          className="form-input"
                        />
                      </div>
                      <div>
                        <FieldLabel>Date du vol *</FieldLabel>
                        <input
                          type="date"
                          name="dateVol"
                          value={form.dateVol}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className="form-input"
                        />
                      </div>
                    </div>
                    {tripType === "roundtrip" && (
                      <div className="form-grid-2" style={{ marginTop: 16 }}>
                        <div>
                          <FieldLabel>Parcours retour *</FieldLabel>
                          <input
                            type="text"
                            name="parcoursRetour"
                            value={form.parcoursRetour}
                            onChange={handleChange}
                            placeholder="Ex : Paris - Lomé"
                            required
                            className="form-input"
                          />
                        </div>
                        <div>
                          <FieldLabel>Date du retour *</FieldLabel>
                          <input
                            type="date"
                            name="dateRetour"
                            value={form.dateRetour}
                            onChange={handleChange}
                            required
                            min={form.dateVol || new Date().toISOString().split("T")[0]}
                            className="form-input"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div
                      style={{
                        background: "#fff0f0",
                        color: "#721c24",
                        padding: "12px 16px",
                        borderRadius: 12,
                        marginBottom: 16,
                        fontSize: "0.9rem",
                      }}
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    style={{
                      width: "100%",
                      padding: "15px",
                      background: `linear-gradient(135deg, ${COLORS.purple} 0%, ${COLORS.purpleLight} 100%)`,
                      color: "white",
                      borderRadius: 12,
                      fontWeight: 700,
                      fontSize: "1rem",
                      border: "none",
                      cursor: isLoading ? "not-allowed" : "pointer",
                      opacity: isLoading ? 0.8 : 1,
                      boxShadow: "0 4px 15px rgba(107,75,170,0.3)",
                      fontFamily: "inherit",
                    }}
                  >
                    {isLoading ? "Traitement en cours..." : "Confirmer la réservation"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
