type Props = {
    value: string | null
    onClick: () => void
}
export default function Cell({value, onClick}: Props) {
    return (
        <button onClick={onClick} className="w-20 h-20 border text-2xl">{value}</button>
    )
}