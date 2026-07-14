/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import Black from "../pieces/Black";
import White from "../pieces/White";

const Dialog = (props) => {
  const { winner, setWinner, setBoard, setPlayer, setMove, setBlackCount, setWhiteCount } = props;

  // const playAgain = () => {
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
    <dialog
      open
      className="inset-0 h-screen w-screen flex items-center justify-center bg-black bg-opacity-50"
    >
      <div className="bg-gray-600 p-5 flex flex-col justify-center items-center">
      {winner === "White" ? <White /> : <Black />}
        <p className="mt-2 text-white text-2xl">{winner} wins!</p>
        <button
          className="mt-4 px-4 py-2 bg-green-700 text-white rounded text-2xl"
          onClick={() => window.location.reload()}
        >
          Play Again
        </button>
      </div>
    </dialog>
  );
};

export default Dialog;
