import { useState } from 'react'
import './App.css'
import Lista from './Lista.jsx'

function App() {
  const [TextoLista, setTextoLista] = useState([])
  const [Texto, setTexto] = useState('')

  function CleanTexto() {
    setTextoLista([])
  }

  function refreshText(e){
    setTexto(e.target.value)
  }

  function addTexto(){
    if (Texto.trim() != ""){
      setTextoLista([...TextoLista, Texto])
      setTexto("")
    }
  }

  return (
    <>
      <div className='main'>
        <div className='entrada'>
          <input type="text" value={Texto} onChange={refreshText}/>
          <button onClick={addTexto}>Agregar</button>
          <button onClick={CleanTexto}>Limpiar</button>
        </div>
        <Lista ListaTxt={TextoLista}/>
      </div>    
    </>
  )
}

export default App
