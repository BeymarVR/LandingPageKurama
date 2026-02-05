# Plan de Desarrollo - Landing Page K'umara Fitness Gym

## 1. Objetivo
Desarrollar una landing page profesional, intuitiva y con información de valor para **K'umara Fitness Gym**, inspirada en diseños tipo Wix (Tech Company / negocio): hero claro, secciones bien definidas, tarjetas de precios y formularios de contacto.

## 2. Stack Tecnológico
| Capa | Tecnología |
|------|------------|
| Frontend | **React** con **Next.js 14** (App Router) |
| Estilos | CSS Modules / Tailwind (opcional) o CSS global con variables |
| Backend/API | **Node.js** vía **Next.js API Routes** (contacto, etc.) |
| Despliegue | Vercel o Node (compatible con ambos) |

## 3. Paleta de Colores (basada en logo)
| Uso | Hex | Nombre |
|-----|-----|--------|
| Fondo oscuro / texto principal | `#040504` | Negro |
| Fondos claros / texto secundario | `#d8dcdd` | Gris claro |
| Acento / CTAs / éxito | `#11ae2e` | Verde |
| Texto gris / bordes | `#5f5f64` | Gris medio |
| Acento secundario / enlaces | `#47738e` | Azul grisáceo |

## 4. Estructura de la Landing (secciones)
1. **Header / Navegación** – Logo, menú (Inicio, Instalaciones, Planes, Horarios, Contacto), CTA “Únete”.
2. **Hero** – Mensaje principal, subtítulo, CTA destacado, imagen o video de fondo opcional.
3. **Instalaciones** – Grid de tarjetas con fotos/iconos: área de pesas, cardio, clases grupales, vestuarios, etc.
4. **Planes y precios** – Tarjetas con nombre del plan, precio, beneficios (listas), botón “Elegir plan”.
5. **Horarios** – Tabla o bloques por día/zona (mañana/tarde) o por tipo de clase.
6. **Contacto** – Formulario (nombre, email, teléfono, mensaje) + envío a API Node (Next.js).
7. **Ubicación** – Dirección, mapa embebido (iframe de Google Maps o similar).
8. **Footer** – Redes, teléfono, email, enlaces legales, copyright.

## 5. Diseño (referencia estilo Wix)
- **Tipografía:** Sans-serif moderna (ej. Inter, Plus Jakarta Sans o similar).
- **Espaciado:** Generoso entre secciones; contenedor max-width para lectura cómoda.
- **Componentes:** Botones con estado hover (verde #11ae2e), tarjetas con sombra sutil, bordes redondeados.
- **Responsive:** Breakpoints 320–750px (móvil), 751–1000px (tablet), 1001px+ (desktop).

## 6. Fases de Implementación
| Fase | Tarea | Entregable |
|------|--------|------------|
| 1 | Inicializar Next.js, dependencias, variables CSS | Proyecto base listo |
| 2 | Layout global, Header, Nav, Hero | Navegación y primera impresión |
| 3 | Secciones Instalaciones, Planes, Horarios | Contenido principal |
| 4 | Contacto, Ubicación, Footer | Conversión y datos |
| 5 | API Route POST /api/contacto (Node.js) | Formulario funcional |
| 6 | Ajustes responsive y accesibilidad | Entrega final |

## 7. Estructura de Carpetas (Next.js App Router)
```
KumaraFitnessGym/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/
│       └── contacto/
│           └── route.ts
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Instalaciones.tsx
│   ├── Planes.tsx
│   ├── Horarios.tsx
│   ├── Contacto.tsx
│   ├── Ubicacion.tsx
│   └── Footer.tsx
├── public/
├── package.json
└── next.config.js
```

## 8. Criterios de Aceptación
- [ ] Diseño intuitivo y claro, con información de valor visible.
- [ ] Paleta de colores aplicada de forma coherente.
- [ ] Paquetes de pago con precios y beneficios visibles.
- [ ] Horarios, contacto, ubicación e instalaciones accesibles.
- [ ] Formulario de contacto enviado vía API (Next.js/Node).
- [ ] Responsive en móvil, tablet y desktop.
- [ ] Código mantenible y listo para desplegar (ej. Vercel).

---

*Documento generado para el proyecto K'umara Fitness Gym. Tecnologías: React (Next.js) + Node.js (API Routes).*
