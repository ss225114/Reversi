/* eslint-disable no-unused-vars */

import { useEffect, useState } from "react";
import Rowbox from "./Rowbox";
import Dialog from "../../dialogs/Dialog";
import Draw from "../../dialogs/Draw";

const setup = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, "w", "b", 0, 0, 0],
  [0, 0, 0, "b", "w", 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
];
const CBoard = () => {
  const [board, setBoard] = useState([...setup]);
  const [player, setPlayer] = useState("black");
  const [move, setMove] = useState(true);
  const [whiteCount, setWhiteCount] = useState();
  const [blackCount, setBlackCount] = useState();
  const [winner, setWinner] = useState("");
  const tempArr = board;

  // const handleRestart = () => {
  //   console.log("Resetting board...");
  //   setBoard([
  //     [0, 0, 0, 0, 0, 0, 0, 0],
  //     [0, 0, 0, 0, 0, 0, 0, 0],
  //     [0, 0, 0, 'v', 0, 0, 0, 0],
  //     [0, 0, 'v', "w", "b", 0, 0, 0],
  //     [0, 0, 0, "b", "w", 'v', 0, 0],
  //     [0, 0, 0, 0, 'v', 0, 0, 0],
  //     [0, 0, 0, 0, 0, 0, 0, 0],
  //     [0, 0, 0, 0, 0, 0, 0, 0],
  //   ]);
  //   setWinner("");
  //   setPlayer("black");
  //   setMove(true);
  //   setBlackCount(2);
  //   setWhiteCount(2);
  // }
  return (
    <>
      <div className="flex justify-center items-center mt-5 text-xl">
        Player Turn : {player}
      </div>
      <div className="flex flex-row gap-10 justify-center items-center mt-3">
        <div>BLACKCOUNT: {blackCount}</div>
        <div>WHITECOUNT: {whiteCount}</div>
      </div>
      {winner === "White" || winner === "Black" ? (
        <Dialog winner={winner} />
      ) : winner === "draw" ? <Draw /> : null}
      <div className="min-h-screen flex flex-col items-center mt-10">
        {board.map((cell, rowIndex) => (
          <Rowbox
            cells={cell}
            rowIndex={rowIndex}
            board={board}
            setBoard={setBoard}
            tempArr={tempArr}
            player={player}
            setPlayer={setPlayer}
            move={move}
            setMove={setMove}
            setWhiteCount={setWhiteCount}
            setBlackCount={setBlackCount}
            setWinner={setWinner}
            key={rowIndex}
          />
        ))}

        <div className="flex justify-center items-center mt-4">
          <button
            className="p-3 bg-green-300 rounded-lg"
            onClick={()=>window.location.reload()}
          >
            RESTART
          </button>
        </div>
      </div>
     
    </>
  );
};

export default CBoard;
