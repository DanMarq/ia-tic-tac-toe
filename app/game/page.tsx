'use client'

import Board from "../components/Board"
import Setup from "../components/Setup"
import { useGame } from "../interface/useGame"

export default function Game() {
    const {
        board,
        players,
        current,
        winner,
        draw,
        mode,
        startPVP,
        startAI,
        play,
        reset
    } = useGame()

     if (!mode) {
        return <Setup onPVP={startPVP} onAI={startAI} />
    }

    return (
        <div className="flex flex-col gap-4">
            <h2>Turno: {players[current].name} ({players[current].symbol})</h2>

            <Board board={board} onPlay={play}></Board>

            {winner && <p>Vencendor: {winner}</p>}
            {draw && <p>Empate!</p>}

            <button onClick={reset}>Reiniciar</button>
        </div>
    )
}