interface Propuesta {
  tema: string;
  descripcion: string;
}

interface PartidoCardProps {
  nombre: string;
  logo: string;
  altLogo?: string;
  propuestas: Propuesta[];
  representante: string;
  fotoRepresentante: string;
  colorTexto?: string;
}

export function PartidoCard({
  nombre,
  logo,
  altLogo,
  propuestas,
  representante,
  fotoRepresentante,
  colorTexto = "text-orange-400"
}: PartidoCardProps) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center justify-center gap-4 mb-8">
        <h1 className={`text-6xl font-bold ${colorTexto}`}>{nombre}</h1>
        <img
          src={logo}
          alt={altLogo || `Logo ${nombre}`}
          className="w-16 h-16 object-contain bg-white rounded-xl p-2 shadow-md"
        />
      </div>

      <main>
        <ul className="p-4">
          {propuestas.map((item, index) => (
            <li key={index} className="p-4">
              <strong className={colorTexto}>{item.tema}:</strong> {item.descripcion}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-center gap-5">
          <p>
            Representante: <strong className={colorTexto}>{representante}</strong>
          </p>
          <img
            src={fotoRepresentante}
            alt={representante}
            className="h-80 w-64 object-cover object-top rounded-xl shadow-lg"
          />
        </div>
      </main>
    </div>
  );
}