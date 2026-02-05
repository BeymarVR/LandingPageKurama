import styles from "./Planes.module.css";

const PLANES = [
  {
    name: "Básico",
    price: "29",
    period: "mes",
    description: "Acceso al gimnasio en horario estándar.",
    benefits: [
      "Acceso a área de pesas y cardio",
      "Vestuarios y lockers",
      "Horario de lunes a viernes",
    ],
    featured: false,
  },
  {
    name: "Premium",
    price: "49",
    period: "mes",
    description: "Todo lo que necesitas para entrenar sin límites.",
    benefits: [
      "Todo lo del plan Básico",
      "Acceso fines de semana",
      "Clases grupales incluidas",
      "Asesoría inicial",
    ],
    featured: true,
  },
  {
    name: "Anual",
    price: "399",
    period: "año",
    description: "El mejor precio si te comprometes todo el año.",
    benefits: [
      "Todo lo del plan Premium",
      "Pago único anual",
      "2 meses de regalo (14 meses por 12)",
      "Prioridad en clases",
    ],
    featured: false,
  },
];

export default function Planes() {
  return (
    <section id="planes" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Planes que se adaptan a ti</h2>
        <p className="section-subtitle">
          Elige el plan que mejor se ajuste a tu ritmo y objetivos. Sin permanencia en planes mensuales.
        </p>
        <div className={styles.grid}>
          {PLANES.map((plan) => (
            <article
              key={plan.name}
              className={`${styles.card} ${plan.featured ? styles.featured : ""}`}
            >
              {plan.featured && <span className={styles.badge}>Recomendado</span>}
              <h3 className={styles.name}>{plan.name}</h3>
              <div className={styles.price}>
                <span className={styles.currency}>$</span>
                <span className={styles.amount}>{plan.price}</span>
                <span className={styles.period}>/{plan.period}</span>
              </div>
              <p className={styles.desc}>{plan.description}</p>
              <ul className={styles.benefits}>
                {plan.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <a href="#contacto" className={`btn ${plan.featured ? "btn-primary" : "btn-outline"} ${styles.cta}`}>
                Elegir plan
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
