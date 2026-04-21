import { checkWinner } from "./logic"

export function getRandomMove(board: (string | null)[]) {
    const empty = board.map((v, i) => (v === null ? i: null)).filter(v => v !== null) as number[]

    return empty[Math.floor(Math.random() * empty.length)]
}

function miniMax(board: (string | null)[], isMaximizing: boolean, ai: string, human: string): number {
    const winner = checkWinner(board)

    if (winner === ai) return 10
    if (winner === human) return -10
    if (!board.includes(null)) return 0

    if(isMaximizing) {
        let best = -Infinity

        for (let i = 0; i < 9; i++) {
            if (!board[i]) {
                board[i] = ai
                const score = miniMax(board, false, ai, human)
                board[i] = null
                best = Math.max(best, score)
            }
        }

        return best
    } else {
        let best = Infinity

        for (let i = 0; i < 9; i++) {
        if (!board[i]) {
            board[i] = human
            const score = miniMax(board, true, ai, human)
            board[i] = null
            best = Math.min(best, score)
        }
        }

        return best
    }
}

export function getBestMove(board: (string | null)[], ai: string, human: string) {
  let bestScore = -Infinity
  let move = -1

  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = ai
      const score = miniMax(board, false, ai, human)
      board[i] = null

      if (score > bestScore) {
        bestScore = score
        move = i
      }
    }
  }

  return move
}

export function getAIMove(board: (string | null)[], difficulty: "easy" | "hard", ai: string, human: string) {
  if (difficulty === "easy") {
    return getRandomMove(board)
  }

  return getBestMove(board, ai, human)
}