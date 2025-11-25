import { useState } from "react"
import { Boton } from "./boton"
import './App.css'

function App() {
  const [display, setDisplay] = useState("0")

  const [realizado, setRealizado] = useState(false)

  const BUTTONS = ["1","2","3","4","5","6","7","8","9","+","0","-","*","/"]

  // let operacionRealizada = false;

  const handleGenericButton = (value: string) => {
    const operadores = ["+","-","*","/"]
    const lastChar = display.slice(-1)

    if (operadores.includes(value) && operadores.includes(lastChar)){
      return
    }

    if (display.length == 1 && display.includes("0") && value !== "0"){
      setDisplay(value)
    } else  if (display.length == 1 && display.includes("0") && value === "0"){
      return
    } else {
      setDisplay(display + value)
    }
  }

  const handleEquals = ():string => {
    const result = eval(display)
    setRealizado(true);
    if (typeof result !== "string") {
      return String(result)
    }
    return result
  }

  const handleCleaner = () => setDisplay("0")
  
  const handleDelete = () => {
    if (display.length !== 1 && realizado !== true){
      setDisplay(display.slice(0, -1))
    } 
    if (display.length == 1 && realizado !== true){
      setDisplay(display.slice(0, -1))
      setDisplay("0")
    }
  }

  return(
    <div className="mother">
      <h1 className="titulo">Calculadora</h1>
      <p className="display">{display}</p>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: 300, margin: 20}}>
        {BUTTONS.map(button => (
          <Boton onClick={() => handleGenericButton(button)}>{button}</Boton>
        ))}
        {/* <Boton onClick={() => setDisplay(display + "1")}>1</Boton>
        <Boton onClick={() => setDisplay(display + "+")}>+</Boton>
        <Boton onClick={() => setDisplay(display + "2")}>2</Boton> */}
        <Boton onClick={() => setDisplay(handleEquals())}>=</Boton>
        <Boton onClick={() => handleCleaner()}>C</Boton>
        <Boton onClick={() => handleDelete()}>DEL</Boton>
      </div>
    </div>
  )
}

export default App
