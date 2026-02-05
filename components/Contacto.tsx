"use client";

import { useState } from "react";
import styles from "./Contacto.module.css";

export default function Contacto() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", mensaje: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("ok");
        setForm({ nombre: "", email: "", telefono: "", mensaje: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className={styles.section}>
      <div className="container">
        <h2 className="section-title">Contacto</h2>
        <p className="section-subtitle">
          Escríbenos para más información, reservar una visita o elegir tu plan.
        </p>
        <div className={styles.wrapper}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label}>
              Nombre
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              Teléfono
              <input
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder="+34 600 000 000"
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              Mensaje
              <textarea
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                required
                rows={4}
                placeholder="¿En qué podemos ayudarte?"
                className={styles.textarea}
              />
            </label>
            {status === "ok" && (
              <p className={styles.feedbackOk}>Mensaje enviado. Te responderemos pronto.</p>
            )}
            {status === "error" && (
              <p className={styles.feedbackError}>Error al enviar. Inténtalo de nuevo.</p>
            )}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando…" : "Enviar mensaje"}
            </button>
          </form>
          <div className={styles.info}>
            <h3>Otros datos</h3>
            <p><strong>Teléfono:</strong> +34 600 000 000</p>
            <p><strong>Email:</strong> info@kumarafitness.com</p>
            <p><strong>Dirección:</strong> Ver sección Ubicación</p>
          </div>
        </div>
      </div>
    </section>
  );
}
