import PpLogo from '../assets/PP.png';
import FeijooFoto from '../assets/Feijoo.jpg';
import { PartidoCard } from '../components/PartidoCard';

export default function PartidoPopular() {
  const propuestas = [
    {
      tema: "Vivienda",
      descripcion: "Propone aumentar la oferta de suelo disponible, agilizar licencias urbanísticas, fomentar la colaboración público-privada y dar mayor seguridad jurídica a los propietarios."
    },
    {
      tema: "Fiscalidad",
      descripcion: "Plantea bajadas de impuestos selectivas, deflactar la tarifa del IRPF para compensar la inflación y reducir trabas burocráticas a autónomos y pymes."
    },
    {
      tema: "Trabajo",
      descripcion: "Prioriza la creación de empleo estable, el apoyo al emprendimiento, la flexibilidad laboral adaptada a las empresas y la reducción del absentismo y la carga administrativa."
    }
  ];

  return (
    <PartidoCard
      nombre="Partido Popular"
      logo={PpLogo}
      propuestas={propuestas}
      representante="Alberto Núñez Feijóo"
      fotoRepresentante={FeijooFoto}
      colorTexto="text-blue-600"
    />
  );
}