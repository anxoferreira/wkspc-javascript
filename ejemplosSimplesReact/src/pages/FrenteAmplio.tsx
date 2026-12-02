import FrenteAmplioLogo from '../assets/FA.png';
import AdaFoto from '../assets/Colau.jpg';
import { PartidoCard } from '../components/PartidoCard';

export default function FrenteAmplio() {
  const propuestas = [
    {
      tema: "Vivienda",
      descripcion: "Es su eje central; propone crear 1,5 millones de viviendas públicas en alquiler asequible en 12 años, limitar los precios de alquiler en zonas tensionadas, prohibir los desahucios sin alternativa habitacional y expropiar inmuebles a grandes propietarios corporativos."
    },
    {
      tema: "Fiscalidad",
      descripcion: "Defiende una reforma fiscal progresiva con una tasa del 3 % a patrimonios superiores a 50 millones de euros (Tasa Zucman), un tipo mínimo del 20 % en Sociedades para grandes corporaciones y una rebaja del IRPF para rentas inferiores a 27.000 euros."
    },
    {
      tema: "Trabajo",
      descripcion: "Plantea avanzar hacia la reducción de la jornada laboral a 32 horas semanales."
    }
  ];

  return (
    <PartidoCard
      nombre="Frente Amplio"
      logo={FrenteAmplioLogo}
      propuestas={propuestas}
      representante="Ada Colau Ballano"
      fotoRepresentante={AdaFoto}
      colorTexto="text-orange-400"
    />
  );
}