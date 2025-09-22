import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
const handlesingle = ()=>{
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);

}
const handleSix = () =>{
    const updatedRuns = runs + 6;
    const updatedSix = sixes + 1;
    setSixes(updatedSix);
    setRuns(updatedRuns);
}
const handleFour = () => {
    const updatedRuns = runs + 4;
    setRuns(updatedRuns);
}

    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Six:{sixes}</small></p>
            {
                runs > 50 && <h3>Your score: 50</h3>
                
            }
            {
                runs > 100 && <h3>Your score:100</h3>
            }
            <h1>Score:{runs} </h1>
            <button onClick={handlesingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}