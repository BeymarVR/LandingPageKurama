import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Instalaciones from "@/components/Instalaciones";
import Planes from "@/components/Planes";
import Horarios from "@/components/Horarios";
import Contacto from "@/components/Contacto";
import Ubicacion from "@/components/Ubicacion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Instalaciones />
        <Planes />
        <Horarios />
        <Contacto />
        <Ubicacion />
        <Footer />
      </main>
    </>
  );
}
