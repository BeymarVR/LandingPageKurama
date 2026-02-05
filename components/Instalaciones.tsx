import styles from "./Instalaciones.module.css";

const INSTALACIONES = [
  {
    title: "Área de pesas",
    description: "Máquinas y peso libre para fuerza e hipertrofia.",
    icon: "💪",
  },
  {
    title: "Cardio",
    description: "Cintas, bicis y elípticas para tu resistencia.",
    icon: "🏃",
  },
  {
    title: "Clases grupales",
    description: "Spinning, funcional, yoga y más con instructores.",
    icon: "🧘",
  },
  {
    title: "Vestuarios",
    description: "Duchas, lockers y zona de preparación.",
    icon: "🚿",
  },
  {
    title: "Zona de estiramiento",
    description: "Espacio dedicado para movilidad y recuperación.",
    icon: "✨",
  },
  {
    title: "Atención personalizada",
    description: "Asesoría y seguimiento para tus objetivos.",
    icon: "🎯",
  },
];

export default function Instalaciones() {
  return (
    <section id="instalaciones" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Nuestras instalaciones</h2>
        <p className="section-subtitle">
          Un espacio pensado para que entrenes cómodo y seguro, con todo lo que necesitas.
        </p>
        <div className={styles.grid}>
          {INSTALACIONES.map((item) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.icon}>{item.icon}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
