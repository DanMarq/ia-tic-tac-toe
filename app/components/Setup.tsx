type Props = {
    onPVP: () => void
    onAI: (level: 'easy' | 'hard') => void
}

export default function Setup({onPVP, onAI}: Props) {
    return (
        <div className="flex flex-col gap-2">
            <button onClick={onPVP}>Jogar 1 vs 1</button>
            <button onClick={() => onAI("easy")}>IA Fácil</button>
            <button onClick={() => onAI("hard")}>IA Difícil</button>
        </div>
    )
}