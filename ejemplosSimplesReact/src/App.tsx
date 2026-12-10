import { Link, Route, Routes } from 'react-router'
import './App.css'
import { Productos } from './pages/Productos'
import { Contacto } from './pages/Contacto'
import { Alumno } from './components/Alumno'
import { PartidoPolitico } from './components/PartidoPolitico'
import { partidos } from './data/partidos'
import Ejem01 from './pages/Ejem01'
import Ejem02 from './pages/Ejem02'
import Ejem03 from './pages/Ejem03'
import Ejem04 from './pages/Ejem04'
import Ejem05 from './pages/Ejem05'
import Ejem06 from './pages/Ejem06'
import Ejem07 from './pages/Ejem07'
import Ejem08 from './pages/Ejem08'
import Ejem09 from './pages/Ejem09'
import Ejem10 from './pages/Ejem10'
import Ejem11 from './pages/Ejem11'
import Ejem12 from './pages/Ejem12'
import Ejem13 from './pages/Ejem13'
import Ejem14 from './pages/Ejem14'
import Ejem15 from './pages/Ejem15'
import Ejem16 from './pages/Ejem16'
import Ejem17 from './pages/Ejem17'
import Ejem18 from './pages/Ejem18'
import DetectarInactividad from './components/DetectarInactividad'

function App() {
  return (
    <>
      <nav className='flex gap-4 justify-center p-4'>
        <Link to="/">Principio</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/productos">Productos</Link>
        {partidos.map(p => (
          <Link key={p.ruta} to={p.ruta}>{p.nombreCorto}</Link>
        ))}
        <Link to="/ejem01">Ej01</Link>
        <Link to="/ejem02">Ej02</Link>
        <Link to="/ejem03">Ej03</Link>
        <Link to="/ejem04">Ej04</Link>
        <Link to="/ejem05">Ej05</Link>
        <Link to="/ejem06">Ej06</Link>
        <Link to="/ejem07">Ej07</Link>
        <Link to="/ejem08">Ej08</Link>
        <Link to="/ejem09">Ej09</Link>
        <Link to="/ejem10">Ej10</Link>
        <Link to="/ejem11">Ej11</Link>
        <Link to="/ejem12">Ej12</Link>
        <Link to="/ejem13">Ej13</Link>
        <Link to="/ejem14">Ej14</Link>
        <Link to="/ejem15">Ej15</Link>
        <Link to="/ejem16">Ej16</Link>
        <Link to="/ejem17">Ej17</Link>
        <Link to="/ejem18">Ej18</Link>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <main className="mt-36 text-center">
              <h1 className="text-4xl text-blue-700 p-4">Bienvenido</h1>
              <Alumno nombre="Manuel" edad={20} />
              <DetectarInactividad />
            </main>
          }
        />
        <Route path="/productos" element={<Productos />} />
        <Route path="/contacto" element={<Contacto />} />
        {partidos.map(({ ruta, ...props }) => (
          <Route key={ruta} path={ruta} element={<PartidoPolitico {...props} />} />
        ))}
        <Route path="/ejem01" element={<Ejem01 />} />
        <Route path="/ejem02" element={<Ejem02 />} />
        <Route path="/ejem03" element={<Ejem03 />} />
        <Route path="/ejem04" element={<Ejem04 />} />
        <Route path="/ejem05" element={<Ejem05 />} />
        <Route path="/ejem06" element={<Ejem06 />} />
        <Route path="/ejem07" element={<Ejem07 />} />
        <Route path="/ejem08" element={<Ejem08 />} />
        <Route path="/ejem09" element={<Ejem09 />} />
        <Route path="/ejem10" element={<Ejem10 />} />
        <Route path="/ejem11" element={<Ejem11 />} />
        <Route path="/ejem12" element={<Ejem12 />} />
        <Route path="/ejem13" element={<Ejem13 />} />
        <Route path="/ejem14" element={<Ejem14 />} />
        <Route path="/ejem15" element={<Ejem15 />} />
        <Route path="/ejem15/:id" element={<Ejem15 />} />
        <Route path="/ejem16" element={<Ejem16 />} />
        <Route path="/ejem17" element={<Ejem17 />} />
        <Route path="/ejem18" element={<Ejem18 />} />
        <Route path='*' element={<p>Pagina no encontrada</p>} />
      </Routes>
    </>
  )
}

export default App