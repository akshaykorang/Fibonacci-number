import React,{useState,useMemo} from "react";
import ReactDom from "react-dom/client"
 function App(){
 const [count,setCount]=useState(0);
 const [number,setNumber]=useState(null);
 
 function Fibonacci(n){
    if (n<=1)
        return n;
    return Fibonacci(n-1)+Fibonacci(n-2);
 }
   const result = useMemo(()=>{return Fibonacci(number)},[number]);
    return(
     <>
     <h1>Counter is {count}</h1>
     <button onClick={()=>setCount(count+1)}>Incriment</button>
     <button onClick={()=>setCount(count-1)}>Decriment</button>
     <div>
        <h2>Fibonacci Number is {result}</h2>
        <input 
        type="Number" onChange={(e)=>setNumber(Number(e.target.value))}></input>
     </div>
    </>

    )
 }

 const Root=ReactDom.createRoot(document.getElementById("root"));
 Root.render(<App/>);
