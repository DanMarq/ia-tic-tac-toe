/* eslint-disable react-hooks/exhaustive-deps */
'use client'

import { useEffect, useState } from "react"
import { checkWinner, isDraw } from "../engine/logic"
import { getAIMove } from "../engine/ia"

type Mode = 'pvp' | 'ai'
type Score = {
    player1: number
    player2: number
    draw: number
}

export function useGame() {
    const STORAGE_KEY = 'tictactoe-score'
    const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null))
    const [current, setCurrent] = useState(0)
    const [mode, setMode] = useState<Mode | null>(null)
    const [difficulty, setDifficulty] = useState<'easy' | 'hard'>('easy')
    
    const [score, setScore] = useState<Score>(() => {
        if (typeof window === 'undefined') {
            return { player1: 0, player2: 0, draw: 0 }
        }

        const saved = localStorage.getItem(STORAGE_KEY)

        return saved
            ? JSON.parse(saved)
            : { player1: 0, player2: 0, draw: 0 }
    })

    const [players, setPlayers] = useState([
        {
            name: 'Você',
            symbol: 'X',
            isAi: false
        },
        {
            name: 'Jogador 2',
            symbol: 'O',
            isAi: false
        }
    ])

    const [winner, setWinner] = useState<string | null>(null)
    const [draw, setDraw] = useState<boolean>(false)

    function startPVP() {
        setMode("pvp")
        setPlayers([
            { 
                name: "Você",
                symbol: "X",
                isAi: false
            },
            { 
                name: "Jogador 2",
                symbol: "O",
                isAi: false
            }
        ])
    }

    function startAI(level: 'easy' | 'hard') {
        setMode('ai')
        setDifficulty(level)
        setPlayers([
            {
                name: 'Você',
                symbol: 'X',
                isAi: false
            },
            {
                name: 'IA',
                symbol: 'O',
                isAi: true
            }
        ])
    }

    function play(index: number) {
        if(board[index] || winner) return

        const newBoard = [...board]
        newBoard[index] = players[current].symbol

        setBoard(newBoard)

        const win = checkWinner(newBoard)
        if(win) {
            setWinner(win)
            setScore(prev => {
                const isPlayer1 = players[0].symbol === win

                return {
                    ...prev,
                    player1: isPlayer1 ? prev.player1 + 1 : prev.player1,
                    player2: !isPlayer1 ? prev.player2 + 1 : prev.player2
                }
            })
            
            return
        }

        if (isDraw(newBoard)) {
            setDraw(true)

            setScore(prev => ({
                ...prev,
                draw: prev.draw + 1
            }))

            return
        }

        setCurrent(prev => prev === 0 ? 1 : 0)
    }

    function resetScore() {
        const empty = { player1: 0, player2: 0, draw: 0 }
        setScore(empty)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(empty))
    }

    useEffect(() => {
        if (mode !== 'ai') return
        if(!players[current].isAi) return
        if(winner || draw) return

        const timeOut = setTimeout(() => {
            const move = getAIMove(board, difficulty, players[current].symbol, players[0].symbol)

            play(move)
        }, 500)

        return () => clearTimeout(timeOut)
    }, [current, board])

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(score))
    }, [score])

    function reset() {
        setBoard(Array(9).fill(null))
        setWinner(null)
        setDraw(false)
        setCurrent(0)
    }

    return {
        board, players, current, winner, draw, mode, score, startPVP, startAI, play, reset, resetScore
    }
}