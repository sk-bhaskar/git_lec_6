// import { useState } from "react"

// //component is a part of javascript, component is pure function, components are function which return jsx code
// //jsx is just like html with some improvement like strictness
// //default export and named export 
// export default function App() {
//   const[input, setInput] = useState("")

//   const[tasks, setTasks] = useState([])

//   const takeInput = (event) =>{
//     setInput(event.target.value)
//   }

//   const storeTask =()=>{
//     const newArr = tasks.push(input);
//     setTasks(newArr);
//   }
  


//   return (
//     <>
//     <h1>Todo List</h1>
//     <input onChange={(event)=>{takeInput(event)}} type = "text" placeholder = "Enter your task"/>
//     <button onClick={storeTask}>Add Task</button>
//     </>
//   )
// }




// import { useState } from "react";
// function App(){
//   let[name,setName] = useState("alice")
//   const chngName = ()=>{
//     setName("david")
//   }
//   return(
//     <>
//     <h1>name is : {name}</h1>
//     <button onClick = {chngName}> chngName</button>
//     </>
//   )
// }
// export default App




// 




import{BrowserRouter, Routes} from "react-router-dom"
import Home from "./assets/Home.jsx"
import Contact from "./assets/Contact.jsx"
function App(){
  return(
    <>
    <BrowserRouter>
    <nav>
      <ul>
        <li><Link to = "/">Home</Link></li>
        <li><Link to = "/">Contact</Link></li>
      </ul>
    </nav>
    <Routes>
      <Route path = "/" element = {<Home/>}/>
      <Route path = "/" element = {<Contact/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default Home