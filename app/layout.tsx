import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K'umara Fitness Gym | Entrena con nosotros",
  description:
    "Gimnasio K'umara Fitness. Planes, horarios, instalaciones y contacto. Únete y alcanza tus metas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
