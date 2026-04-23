type Props = {
    value: string | null
    onClick: () => void
}
export default function Cell({value, onClick}: Props) {
    return (
        <button onClick={onClick} className="bg-[#3e1b5e] aspect-square rounded-2xl flex items-center justify-center text-5xl font-bold text-[#81d4fa] shadow-inner">{value}</button>
    )
}