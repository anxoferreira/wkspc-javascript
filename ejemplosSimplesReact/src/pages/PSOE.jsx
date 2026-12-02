import PsoeLogo from '../assets/PSOE.png';
import PedroFoto from '../assets/Pedro.jpg';
import { PartidoCard } from '../components/PartidoCard';

export default function PSOE() {
  const propuestas = [
    {
      tema: "Vivienda",
      descripcion: "Impulsa la ampliación del parque de vivienda pública y asequible, el despliegue de líneas de avales y ayudas para jóvenes y el desarrollo de la Ley de Vivienda en las comunidades que la apliquen."
    },
    {
      tema: "Fiscalidad",
      descripcion: "Apuesta por mantener la progresividad fiscal, gravar a las grandes fortunas y corporaciones y financiar los servicios públicos y el Estado del bienestar."
    },
    {
      tema: "Trabajo",
      descripcion: "Defiende el refuerzo de la negociación colectiva, la subida progresiva del Salario Mínimo Interprofesional (SMI) y políticas activas de empleo y formación."
    }
  ];

  return (
    <PartidoCard
      nombre="Partido Socialista Obrero Español"
      logo={PsoeLogo}
      propuestas={propuestas}
      representante="Pedro Sánchez Pérez-Castejón"
      fotoRepresentante={PedroFoto}
      colorTexto="text-red-600"
    />
  );
}