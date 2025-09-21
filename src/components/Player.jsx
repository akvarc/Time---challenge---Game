import { useState, useRef } from "react";
import ResultModel from "./ResultModel";

export default function Player() {
  const playername =useRef();
  const [enterplayername,setplayername]=useState(null);

  function handlclick(){
    setplayername(playername.current.value);
    
  }
  return (    
    <section id="player">
      <h2>Welcome { enterplayername ?? 'unknown entity'}</h2>
      <p>
        <input type="text" ref={playername}/>
        <button onClick={handlclick}>Set Name</button>
      </p>
    </section>
  );
}
