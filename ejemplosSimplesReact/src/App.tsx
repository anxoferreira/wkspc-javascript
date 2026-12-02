import { Link, Route, Routes } from 'react-router'
import './App.css'
import { Productos } from './pages/Productos'
import { Contacto } from './pages/Contacto'
import { Alumno } from './components/Alumno'
import { PartidoPopular } from './pages/PartidoPopular'
import { PSOE } from './pages/PSOE'
import { Vox1 } from './pages/Vox'
import { FA } from './pages/FrenteAmplio'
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


function App() {

  return (
    <>
      <nav className='flex gap-6 justify-center p-4'>
        <Link to="/">Principio</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/partidopopular">PP</Link>
        <Link to="/partidosocialista">PSOE</Link>
        <Link to="/vox">Vox</Link>
        <Link to="/frenteamplio">FA</Link>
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
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <main className="mt-36 text-center">
              <h1 className="text-4xl text-blue-700 p-4">Bienvenido</h1>
              <Alumno nombre="Manuel" edad={20} />
            </main>
          }
        />
        <Route path="/productos" element={<Productos />}/>
        <Route path="/contacto" element={<Contacto />}/>
        <Route path="/partidopopular" element={<PartidoPopular/>}/>
        <Route path="/partidosocialista" element={<PSOE/>}/>
        <Route path="/vox" element={<Vox1/>}/>
        <Route path="/frenteamplio" element={<FA/>}/>
        {/* Route[path="/ejem$$" element={<Ejem$$}]/*12 */} 
        <Route path="/ejem01" element={<Ejem01/>} />
        <Route path="/ejem02" element={<Ejem02/>} />
        <Route path="/ejem03" element={<Ejem03/>} />
        <Route path="/ejem04" element={<Ejem04/>} />
        <Route path="/ejem05" element={<Ejem05/>} />
        <Route path="/ejem06" element={<Ejem06/>} />
        <Route path="/ejem07" element={<Ejem07/>} />
        <Route path="/ejem08" element={<Ejem08/>} />
        <Route path="/ejem09" element={<Ejem09/>} />
        <Route path="/ejem10" element={<Ejem10/>} />
        <Route path="/ejem11" element={<Ejem11/>} />
        <Route path="/ejem12" element={<Ejem12/>} /> 
      </Routes>
    </>
  )
}

export default App