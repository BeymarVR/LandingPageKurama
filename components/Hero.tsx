import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>
          Entrena con <span>K&apos;umara</span>
        </h1>
        <p className={styles.subtitle}>
          Tu espacio para alcanzar tus metas. Instalaciones modernas, planes a tu medida y un equipo que te acompaña.
        </p>
        <div className={styles.actions}>
          <a href="#planes" className="btn btn-primary">
            Ver planes
          </a>
          <a href="#contacto" className="btn btn-outline">
            Contactar
          </a>
        </div>
      </div>
    </section>
  );
}
