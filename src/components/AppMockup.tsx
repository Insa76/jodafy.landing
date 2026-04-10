import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function AppMockup() {

  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  useEffect(() => {

    const move = (e: MouseEvent) => {

      const x = (window.innerHeight / 2 - e.clientY) / 40
      const y = (e.clientX - window.innerWidth / 2) / 40

      setRotate({ x, y })

    }

    window.addEventListener("mousemove", move)

    return () => window.removeEventListener("mousemove", move)

  }, [])

  return (

    <motion.div

      animate={{
        rotateX: rotate.x,
        rotateY: rotate.y
      }}

      transition={{
        type: "spring",
        stiffness: 80,
        damping: 15
      }}

      style={{ transformStyle: "preserve-3d" }}

      className="bg-black rounded-2xl shadow-2xl p-6 w-full max-w-lg"

    >

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h3 className="text-white font-bold text-lg">
          Jodafy
        </h3>

        <span className="text-gray-400 text-sm">
          Panel
        </span>

      </div>

      {/* EVENTO */}

      <div className="bg-gray-900 p-4 rounded-lg mb-4">

        <p className="text-white font-semibold">
          🎉 Cumple de Martina
        </p>

        <p className="text-gray-400 text-sm">
          120 invitados
        </p>

      </div>

      {/* INVITADO */}

      <div className="bg-gray-900 p-4 rounded-lg mb-4">

        <p className="text-white">
          Juan Perez
        </p>

        <p className="text-green-400 text-sm">
          ✔ Confirmado
        </p>

      </div>

      {/* QR */}

      <div className="bg-white p-6 rounded-lg flex justify-center">

        <div className="w-24 h-24 bg-black"></div>

      </div>

    </motion.div>

  )

}