import VoxLogo from '../assets/VOX.png';
import AbascalFoto from '../assets/Santiago.jpg';
import { PartidoCard } from '../components/PartidoCard';

export default function Vox() {
  const propuestas = [
    {
      tema: "Vivienda",
      descripcion: "Defiende medidas más duras contra la ocupación ilegal, mayor protección de la propiedad privada y políticas centradas en facilitar el acceso a la vivienda a familias nacionales."
    },
    {
      tema: "Fiscalidad",
      descripcion: "Aboga por una simplificación fiscal profunda, rebaja generalizada de impuestos sobre la renta y el patrimonio y reducción del gasto público considerado superfluo."
    },
    {
      tema: "Trabajo",
      descripcion: "Propone aliviar los costes laborales y fiscales de autónomos y empresas, revisar normativas laborales y priorizar la industria y el sector primario nacionales."
    }
  ];

  return (
    <PartidoCard
      nombre="Vox"
      logo={VoxLogo}
      propuestas={propuestas}
      representante="Santiago Abascal Conde"
      fotoRepresentante={AbascalFoto}
      colorTexto="text-green-600"
    />
  );
}