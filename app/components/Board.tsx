import Cell from "./Cell"

type Props = {
    board: (string | null)[]
    onPlay: (index: number) => void
}

export default function Board({board, onPlay}: Props) {
    return (
        <div className="grid grid-cols-3 gap-4 w-full">
            {board.map((cell, i) => (
                <Cell key={i} value={cell} onClick={()=> onPlay(i)}></Cell>
            ))}
        </div>
    )
}