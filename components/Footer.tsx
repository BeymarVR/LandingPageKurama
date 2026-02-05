import styles from "./Footer.module.css";

const REDES = [
  { label: "Facebook", href: "#", icon: "f" },
  { label: "Instagram", href: "#", icon: "ig" },
  { label: "WhatsApp", href: "#", icon: "wa" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <span className={styles.logo}>K&apos;umara Fitness Gym</span>
            <p>Tu espacio para entrenar y superarte.</p>
          </div>
          <div className={styles.links}>
            <h4>Enlaces</h4>
            <a href="#instalaciones">Instalaciones</a>
            <a href="#planes">Planes</a>
            <a href="#horarios">Horarios</a>
            <a href="#contacto">Contacto</a>
            <a href="#ubicacion">Ubicación</a>
          </div>
          <div className={styles.social}>
            <h4>Síguenos</h4>
            <div className={styles.icons}>
              {REDES.map((r) => (
                <a
                  key={r.label}
                  href={r.href}
                  aria-label={r.label}
                  className={styles.icon}
                >
                  {r.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.copyright}>
          © {year} K&apos;umara Fitness Gym. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
