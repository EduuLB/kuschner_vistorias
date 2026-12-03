import Cabecalho from './components/Cabecalho'
import Topo from './components/Topo'
import Vistorias from './components/Vistorias'
import Laudo from './components/Laudo'
import Duvidas from './components/Duvidas'
import Rodape from './components/Rodape'
import './App.css'

function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Topo />
        <Vistorias />
        <Laudo />
        <Duvidas />
      </main>
      <Rodape />
    </>
  )
}

export default App
