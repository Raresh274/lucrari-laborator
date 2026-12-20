export function CarteDeVizita({ nume, functie = "Student", email, telefon }) {
  return (
    <article style={styles.card}>
      <h2 style={styles.nume}>{nume}</h2>
      <p style={styles.linie}>{functie}</p>
      <p style={styles.linie}>{email}</p>
      {telefon && <p style={styles.linie}>Tel: {telefon}</p>}
    </article>
  );
}

export default function Ex1() {
  return (
    <main style={styles.pagina}>
      <div style={styles.lista}>
        <CarteDeVizita
          nume="Ana Popescu"
          functie="Coordonator"
          email="ana@exemplu.ro"
          telefon="0722 123 456"
        />
        <CarteDeVizita nume="Mihai Ionescu" email="mihai@exemplu.ro" />
        <CarteDeVizita
          nume="Elena Pop"
          functie="Designer"
          email="elena@exemplu.ro"
        />
      </div>
    </main>
  );
}

const styles = {
  pagina: {
    minHeight: "100vh",
    backgroundColor: "#f8f4ed",
    padding: "32px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#3a2e25",
    boxSizing: "border-box",
  },
  lista: {
    maxWidth: "560px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "20px 24px",
    borderRadius: "14px",
    boxShadow: "0 6px 18px rgba(92, 58, 33, 0.07)",
  },
  nume: {
    margin: "0 0 6px",
    fontSize: "18px",
    color: "#2e241d",
  },
  linie: {
    margin: "4px 0",
    fontSize: "14px",
    color: "#7a6f66",
  },
};
