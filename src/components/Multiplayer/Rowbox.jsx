/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import Cell from "./Cell"


const Rowbox = (props) => {
    const { cells, rowIndex, setBoard, board, tempArr, player, setPlayer, move, setMove, setWhiteCount, setBlackCount, setWinner} = props;

  return (
    <div className=" flex rounded-md duration-200 ">
        {cells.map((item, colIndex) => (
        <Cell
          item={item}
          rowIndex={rowIndex}
          colIndex={colIndex}
          setBoard={setBoard}
          board={board}
          tempArr={tempArr}
          player={player}
          setPlayer={setPlayer}
          move={move}
          setMove={setMove}
          setWhiteCount={setWhiteCount}
          setBlackCount={setBlackCount}
          setWinner={setWinner}
          key={colIndex}
        />
      ))}
    </div>
  )
}

export default Rowbox