import { Route, Routes } from "react-router-dom"
import GamePage from "./GamePage"
import Board from "./components/Multiplayer/Board"
import CBoard from "./components/AI/CBoard"



const PageRoute = () => {
  return (
    <Routes>
        <Route index element={<GamePage />} />
        <Route path="/game-mul" element={<Board />} />
        <Route path="/game-ai" element={<CBoard />} />
      </Routes>
  )
}

export default PageRoute