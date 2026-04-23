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
        score,
        startPVP,
        startAI,
        play,
        reset
    } = useGame()

     if (!mode) {
        return <Setup onPVP={startPVP} onAI={startAI} />
    }

    return (
        <section className="bg-[#5a1e76] min-h-screen flex items-center justify-center p-4">
            <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl w-full gap-12">
                <div className="hidden lg:block text-left select-none">
                    <h1 className="title-font text-[180px] leading-[0.8] tracking-tighter">
                        <span className="text-[#f1c40f] block">Jogo</span>
                        <span className="text-[#81d4fa] block">da</span>
                        <span className="text-[#f1c40f] block">Velha</span>
                    </h1>
                </div>
                
                <div className="bg-[#1a0a2e] p-8 rounded-[40px] shadow-2xl w-full max-w-md flex flex-col items-center relative">
                    <div className="grid grid-cols-3 gap-4 w-full mb-8">
                        <div className="bg-[#81d4fa] rounded-xl p-3 text-center">
                            <p className="text-xs font-bold text-[#1a0a2e] uppercase">{players[0].name}</p>
                            <p className="text-2xl font-bold text-[#1a0a2e]">{score.player1}</p>
                        </div>
                        <div className="bg-[#d1e9ff] rounded-xl p-3 text-center">
                            <p className="text-xs font-bold text-[#1a0a2e] uppercase">Empates</p>
                            <p className="text-2xl font-bold text-[#1a0a2e]">{score.draw}</p>
                        </div>
                        <div className="bg-[#f1c40f] rounded-xl p-3 text-center">
                            <p className="text-xs font-bold text-[#1a0a2e] uppercase">{players[1].name}</p>
                            <p className="text-2xl font-bold text-[#1a0a2e]">{score.player2}</p>
                        </div>
                    </div>

                    <Board board={board} onPlay={play}></Board>

                    <div className="absolute -bottom-4 w-[110%] flex justify-center">
                        <div className="bg-[#388e3c] text-white px-8 py-3 rounded-lg font-bold text-lg shadow-lg relative z-10">
                            Turno: {players[current].name} ({players[current].symbol})
                            <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 border-16 border-transparent border-r-[#2e7d32] -z-10"></div>
                            <div className="absolute right-0 top-1/2 translate-x-full -translate-y-1/2 border-16 border-transparent border-l-[#2e7d32] -z-10"></div>
                        </div>
                    </div>
                </div>
                

                

                {winner && <p>Vencendor: {winner}</p>}
                {draw && <p>Empate!</p>}

                <button onClick={reset}>Reiniciar</button>
            </div>
        </section>
    )
}