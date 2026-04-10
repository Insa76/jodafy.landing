import { motion } from "framer-motion";
import AppMockup from "../components/AppMockup";

import MouseParticles from "../components/MouseParticles";
//import DemoFlow from "../components/DemoFlow"
import Navbar from "../components/Navbar";
import {
  Camera,
  CalendarCheck,
  QrCode,
  ChartColumn,
  PartyPopper,
  Gem,
  Building2,
  Cake,
  Printer,
  Mail,
  Smartphone,
  BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

const features: Feature[] = [
  {
    icon: Mail,
    title: "Invitaciones QR",
    text: "Cada invitado recibe una invitación única con código QR.",
  },
  {
    icon: Smartphone,
    title: "Confirmación RSVP",
    text: "Los invitados confirman su asistencia fácilmente.",
  },
  {
    icon: Camera,
    title: "Escáner de acceso",
    text: "Escanea el QR en la entrada y valida invitados.",
  },
  {
    icon: BarChart3,
    title: "Monitor del evento",
    text: "Ve en tiempo real quién ya ingresó al evento.",
  },
  {
    icon: Printer,
    title: "Exportar invitaciones",
    text: "Descarga todas las invitaciones en PDF.",
  },
  {
    icon: Mail,
    title: "Galería del evento",
    text: "Comparte fotos y recuerdos con los invitados.",
  },
];

export default function Home() {
  return (
    <>
      <MouseParticles />
      <Navbar />

      {/* HERO */}

      <div className=" min-h-screen bg-yellow-400 flex items-center z-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* TEXTO */}

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-extrabold mb-6 text-black leading-tight"
            >
              Organiza tu fiesta
              <br />
              con invitaciones inteligentes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl mb-8 text-black/80"
            >
              Crea tu evento, envía invitaciones QR y controla el acceso en
              segundos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4"
            >
              <button className="bg-black text-white px-6 py-3 rounded-lg text-lg hover:scale-105 transition">
                Crear evento
              </button>

              <button className="border border-black px-6 py-3 rounded-lg text-lg hover:scale-105 transition">
                Ver demo
              </button>
            </motion.div>
          </div>

          {/* MOCKUP */}

          <div className="flex justify-center">
            <AppMockup />
          </div>
        </div>
      </div>

      {/* COMO FUNCIONA */}

      <section id="como" className="bg-black py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-yellow-400 font-bold mb-16">Cómo funciona Jodafy</h2>

          <div className=" grid md:grid-cols-4 gap-10">
            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">
                <CalendarCheck size={50} className="text-yellow-400"/>
              </div>

              <h3 className="text-xl font-bold mb-3">Crear tu evento</h3>

              <p className="text-gray-600">
                Configura tu fiesta en segundos con nombre, fecha e invitados.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">
                <QrCode size={50} className="text-yellow-400"/>
              </div>

              <h3 className="text-xl font-bold mb-3">Enviar invitaciones QR</h3>

              <p className="text-gray-600">
                Cada invitado recibe una invitación única con código QR.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">
                <Camera size={50} className="text-yellow-400"/>
              </div>

              <h3 className="text-xl font-bold mb-3">Escanear acceso</h3>

              <p className="text-gray-600">
                Escanea el QR en la entrada y controla quién ya ingresó al
                evento.
              </p>
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">
                <ChartColumn size={50} className="text-yellow-400" />
              </div>

              <h3 className="text-xl font-bold mb-3">Evento en vivo</h3>

              <p className="text-gray-600">
                Monitorea quién ya ingresó al evento en tiempo real.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FUNCIONES */}

      <section id="funciones" className="bg-black py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-yellow-400 font-bold mb-16">
            Todo lo que necesitas para tu evento
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={i}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 40 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="p-8 bg-white rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1"
                >
                  <div className="mb-4 w-14 h-14 flex items-center justify-center bg-yellow-100 rounded-xl mx-auto">
                    <Icon size={30} className="text-yellow-500" />
                  </div>

                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>

                  <p className="text-gray-600">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEMO 

<section id="demo" className="bg-white py-24">

  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-bold mb-16">

      

    </h2>

    

  </div>

</section>*/}

      {/* CASOS DE USO */}

      <section className="bg-yellow-400 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16 text-black">
            Perfecto para cualquier tipo de evento
          </h2>

          <div className="grid md:grid-cols-4 gap-10">
            <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-5xl mb-4">
                <Cake size={50} />
              </div>
              <h3 className="font-bold text-lg mb-2">Cumpleaños</h3>
              <p className="text-gray-600">
                Invita amigos y controla el acceso fácilmente.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-5xl mb-4">
                <Gem size={50} />
              </div>
              <h3 className="font-bold text-lg mb-2">Casamientos</h3>
              <p className="text-gray-600">
                Gestiona invitados y confirmaciones sin estrés.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-5xl mb-4">
                <Building2 size={50} />
              </div>
              <h3 className="font-bold text-lg mb-2">Eventos empresariales</h3>
              <p className="text-gray-600">
                Organiza accesos y controla asistencia.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-5xl mb-4">
                <PartyPopper size={50} />
              </div>
              <h3 className="font-bold text-lg mb-2">Fiestas privadas</h3>
              <p className="text-gray-600">
                Controla el ingreso y evita invitados duplicados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}

      <section className="bg-black py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Empieza a organizar tu fiesta hoy
          </h2>

          <p className="text-gray-300 text-lg mb-10">
            Crea tu evento, invita a tus amigos y controla el acceso en segundos
            con Jodafy.
          </p>

          <button className="bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl text-lg hover:scale-105 transition">
            Crear evento
          </button>
        </div>
      </section>
    </>
  );
}
