import { motion } from "framer-motion"

export default function DemoFlow(){

  const steps = [
    {
      title:"Crear evento",
      icon:"🎉",
      text:"Configura tu evento en segundos"
    },
    {
      title:"Invitar amigos",
      icon:"📨",
      text:"Envía invitaciones con QR único"
    },
    {
      title:"Escanear acceso",
      icon:"📷",
      text:"Controla el ingreso en la entrada"
    },
    {
      title:"Evento en vivo",
      icon:"📊",
      text:"Monitorea quién ya ingresó"
    }
  ]

  return(

    <div className="grid md:grid-cols-4 gap-8">

      {steps.map((step,i)=>(
        
        <motion.div
          key={i}
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.6,delay:i*0.2}}
          className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
        >

          <div className="text-5xl mb-4">
            {step.icon}
          </div>

          <h3 className="font-bold text-lg mb-2">
            {step.title}
          </h3>

          <p className="text-gray-600">
            {step.text}
          </p>

        </motion.div>

      ))}

    </div>

  )

}