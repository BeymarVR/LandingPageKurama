import styles from "./Horarios.module.css";

const HORARIOS_GIM = [
  { dias: "Lunes - Viernes", horario: "6:00 - 22:00" },
  { dias: "Sábado", horario: "8:00 - 18:00" },
  { dias: "Domingo", horario: "8:00 - 14:00" },
];

const CLASES = [
  { nombre: "Spinning", dias: "Lun, Mié, Vie", hora: "7:00 y 18:00" },
  { nombre: "Funcional", dias: "Mar, Jue", hora: "9:00 y 19:00" },
  { nombre: "Yoga", dias: "Sábado", hora: "10:00" },
];

export default function Horarios() {
  return (
    <section id="horarios" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Horarios</h2>
        <p className="section-subtitle">
          Abrimos temprano y cerramos tarde para que encaje con tu día.
        </p>
        <div className={styles.wrapper}>
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>Gimnasio</h3>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Días</th>
                    <th>Horario</th>
                  </tr>
                </thead>
                <tbody>
                  {HORARIOS_GIM.map((row) => (
                    <tr key={row.dias}>
                      <td>{row.dias}</td>
                      <td>{row.horario}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>Clases grupales</h3>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Clase</th>
                    <th>Días</th>
                    <th>Hora</th>
                  </tr>
                </thead>
                <tbody>
                  {CLASES.map((row) => (
                    <tr key={row.nombre}>
                      <td>{row.nombre}</td>
                      <td>{row.dias}</td>
                      <td>{row.hora}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
