import { motion } from "framer-motion"

export default function Navbar(){

  return(

    <motion.nav
      initial={{y:-60,opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{duration:0.6}}
      className=" top-0 left-0 w-full z-50"
    >

      <div className="bg-yellow-400 max-w-8xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}

        <div className="text-2xl font-bold text-black">
          Jodafy
        </div>

        {/* LINKS */}

        <div className="hidden md:flex gap-8 text-black font-medium">

          <a href="#como" className="hover:opacity-70">
            Cómo funciona
          </a>

          <a href="#funciones" className="hover:opacity-70">
            Funciones
          </a>

          <a href="#demo" className="hover:opacity-70">
            Demo
          </a>

        </div>

        {/* BOTON */}

        <button className="bg-black text-white px-4 py-2 rounded-lg hover:scale-105 transition">

          Crear evento

        </button>

      </div>

    </motion.nav>

  )

}