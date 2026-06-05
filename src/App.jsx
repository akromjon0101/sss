
import { useState } from 'react'
import './App.css'


function App() {
  
    // useState 

  let a = 0

  const[number, setNumber] = useState(0)

  const[rasm,setRasm] = useState(true)

  const[text,setText] = useState('')

  console.log(rasm);
  
  return (
    <>

    <div className="box">
      <button onClick={()=> setNumber(number + 1)}>+</button>
    <h1>{number}</h1>
    <button onClick={()=> setNumber(number - 1)}>-</button>
    </div>

    <div className="box1" >
      <button onClick={()=> setRasm(true)}>show</button>
      <button onClick={()=> setRasm(false)}>hide</button>
      <img src="./1.png" alt=""  style={{display: rasm == true ? 'block' : 'none'}}/>
    </div>
    <input type="text" onChange={(e)=> setText(e.target.value)
    }/>
    <h1>{text}</h1>
    </>
  )
}

export default App
