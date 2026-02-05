# K'umara Fitness Gym – Landing Page

Landing page profesional para el gimnasio **K'umara Fitness Gym**, desarrollada con **React (Next.js)** y **Node.js** (API Routes).

## Requisitos

- Node.js 18+
- npm

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Modo desarrollo (http://localhost:3000)
npm run dev

# Build de producción
npm run build

# Ejecutar en producción
npm start
```

## Contenido de la landing

- **Hero**: mensaje principal y CTAs (Ver planes / Contactar).
- **Instalaciones**: área de pesas, cardio, clases grupales, vestuarios, etc.
- **Planes**: Básico, Premium y Anual con precios y beneficios (editable en `components/Planes.tsx`).
- **Horarios**: tabla de apertura del gimnasio y clases grupales (editable en `components/Horarios.tsx`).
- **Contacto**: formulario que envía a `POST /api/contacto` (API en Node/Next.js).
- **Ubicación**: dirección y mapa (cambiar en `components/Ubicacion.tsx` y en el iframe de Google Maps).
- **Footer**: enlaces y redes (actualizar URLs en `components/Footer.tsx`).

## Paleta de colores (logo)

- `#040504` – fondo oscuro / texto
- `#d8dcdd` – fondos claros
- `#11ae2e` – acento / CTAs
- `#5f5f64` – gris
- `#47738e` – enlaces

## API de contacto

- **Ruta**: `POST /api/contacto`
- **Body**: `{ nombre, email, telefono?, mensaje }`
- Por defecto solo hace `console.log`. Para enviar emails, integra Nodemailer, Resend o tu servicio en `app/api/contacto/route.ts`.

## Plan de desarrollo

Ver [PLAN-DE-DESARROLLO.md](./PLAN-DE-DESARROLLO.md) para el plan completo y la estructura del proyecto.
