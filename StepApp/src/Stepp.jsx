import { useState } from "react";
import "./Stepp.css";
export const Stepp = () => {
    const [cnt, setCount] = useState(0);
    const [step, setStep] = useState(1);

    if (cnt < 0) {
        setCount(0);
    }
    if (cnt > 100) {    
        setCount(0);
    }
    //const val=1;
    return (
        <div className="container">
            <h1 style={{color: "black"}}>Step Up</h1>
            <p className="count">Count: {cnt}</p>
           <div className="inputBox">
          <label>Step: </label> <input type="number" value={step}  placeholder="Enter step" onChange={(e)=>setStep(e.target.value)}/>
              </div> 
             <br />
            <br />
            <div className="btns">
            <button onClick={() => setCount(cnt + Number(step))}>Increment</button>
            <button onClick={() => setCount(cnt - Number(step))}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
            </div>
        </div>
    );
};