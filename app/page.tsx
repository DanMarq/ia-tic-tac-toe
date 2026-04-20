'use client'

import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  const init = () => {
    router.push('/game')
  }

  return (
    <div className="h-screen flex items-center justify-center">
      <button onClick={init} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">Iniciar</button>
    </div>
  )
}