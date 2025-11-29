import React, { useEffect, useState } from 'react'

const TicTacToeGame = () => {

   const [boxes, setBoxes]= useState(Array(9).fill(""));
    const [isOturn, setIsOTurn]= useState(true);
    const [display, setDisplay]= useState("");

    let winPattern= [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];


    function Handler(index){
      if(boxes[index] || display ){
        return;
      }
      const newBoxes= [...boxes];
      newBoxes[index]= isOturn? "O": "X";
      setBoxes(newBoxes);
      setIsOTurn(!isOturn);
    }

    function checkWinner(){
      draw();
      for( let i=0; i<winPattern.length; i++){
        const [x,y,z]= winPattern[i];
        if(boxes[x] && boxes[x]===boxes[y] && boxes[y]===boxes[z]){
          setDisplay(`Winner is: ${isOturn? "X": "O"}`);
          break;
        } 
      }
    }

    function draw(){
      if(!boxes.includes("")){
        setDisplay(`Draw`);

      }
    }

    function reset(){
      setBoxes(Array(9).fill(""));
      setDisplay("");
      setIsOTurn(true);
    }

    useEffect(()=>{
      checkWinner();
    },[isOturn]);

  return (
    <div>
      <div className='outer'>
          <h1>{isOturn? "O's turn": "X's turn"}</h1>
            <div className='box'>
                {boxes.map((value, index)=>(<button key={index} className='btn' onClick={()=> Handler(index)}>{value}</button>))}
            </div>
            <button onClick={reset}>Restart Game</button>
            <p>{display}</p>
        </div>
      
    </div>
  )
}

export default TicTacToeGame