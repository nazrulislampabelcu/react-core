import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0);

    const handleSingle = () =>{
        const updateRuns = runs + 1;
        setRuns (updateRuns)
    }
    
 const handleSix= () =>{
        const updateRuns = runs + 6;
        setRuns (updateRuns)
    }
    
 const handleFour= () =>{
        const updateRuns = runs + 4;
        setRuns (updateRuns)
    }
    

    return (
        <div>
            <h3>Player Bangla Batsman</h3>
            {runs > 50 && <p>Your score : 50</p>}
            <h2>Score :{runs} </h2>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleSix}>Six</button>
            <button onClick={handleFour}>six</button>
        </div>
    )
}