import styles from "./Ubicacion.module.css";

const DIRECCION = "Calle Ejemplo 123, 28001 Madrid, España";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.497350507074!2d-3.703790323355885!3d40.416775472286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287e23931a0d%3A0x8a0e2e2e2e2e2e2e!2sPuerta%20del%20Sol%2C%20Madrid!5e0!3m2!1ses!2ses!4v1234567890";

export default function Ubicacion() {
  return (
    <section id="ubicacion" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Ubicación</h2>
        <p className="section-subtitle">
          Ven a conocernos. Estamos en un lugar accesible con buen transporte.
        </p>
        <div className={styles.wrapper}>
          <div className={styles.address}>
            <h3>Dirección</h3>
            <p>{DIRECCION}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Abrir en Google Maps
            </a>
          </div>
          <div className={styles.mapWrap}>
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación K'umara Fitness Gym"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
