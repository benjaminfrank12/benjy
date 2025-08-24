
//  components
import Contacto from "@/components/Contacto";
import Experiencia from "@/components/Experiencia";
import Inicio from "@/components/Inicio";
import Proyectos from "@/components/Proyectos";
import Sobre_Mi from "@/components/Sobre_Mi";

export default function Home() {

  return (
      <main>
        <Inicio/>
        <Sobre_Mi/>
        <Experiencia/>
        <Proyectos/>
        <Contacto/>
      </main>
  );
}
