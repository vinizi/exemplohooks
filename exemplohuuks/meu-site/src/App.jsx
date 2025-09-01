import { useState } from 'react';
import './App.css'

function App() {
  var nome = "Vinícius";
  var sobrenome = "Calegari";
  function seuSobrenome(event){
    sobrenome = event.target.value;
    setSurname(event.target.value)

  }
  const [surname, setSurname] = useState()

  const [name, setName] = useState()
  
function mudarNome(event){
    nome = event.target.value;
    setName(event.target.value)

}
  return (
    <>
    <p>Informe seu nome:</p>
     <input onChange={mudarNome}  />
     <p>Informe seu sobrenome:</p>
     <input onChange={seuSobrenome}/>
     <p>{nome}</p>
     <p>Seu nome: {name}</p>
     <p>Seu sobrenome: {surname}</p> 
    </>
  )
}

export default App
