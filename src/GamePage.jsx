import { Link } from "react-router-dom"

const GamePage = () => {
  return (
    <>
        <div className="flex justify-center items-center mt-10 text-2xl">OTHELLO</div>
        <div className="flex flex-col justify-center items-center gap-5 p-5">
        <Link to="/game-mul" className="bg-red-500 text-white text-xl p-3 rounded-lg">Play with a friend</Link>
        <Link to="/game-ai" className="bg-green-400 text-white text-xl p-3 rounded-lg">Play with AI</Link>
        </div>
    </>
  )
}

export default GamePage