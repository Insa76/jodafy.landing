export default function Footer(){

  return(

    <footer className="bg-gray-900 text-white py-16">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* MARCA */}

        <div>

          <h3 className="text-2xl font-bold mb-4">
            Jodafy
          </h3>

          <p className="text-gray-400">
            Invitaciones inteligentes para eventos.
            Organiza tu fiesta y controla el acceso
            de forma simple.
          </p>

        </div>

        {/* PRODUCTO */}

        <div>

          <h4 className="font-semibold mb-4">
            Producto
          </h4>

          <ul className="space-y-2 text-gray-400">

            <li>
              <a href="#como" className="hover:text-white">
                Cómo funciona
              </a>
            </li>

            <li>
              <a href="#funciones" className="hover:text-white">
                Funciones
              </a>
            </li>

            <li>
              <a href="#demo" className="hover:text-white">
                Demo
              </a>
            </li>

          </ul>

        </div>

        {/* EMPRESA */}

        <div>

          <h4 className="font-semibold mb-4">
            Empresa
          </h4>

          <ul className="space-y-2 text-gray-400">

            <li>
              Contacto
            </li>

            <li>
              Powered by Signos
            </li>

          </ul>

        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="text-center text-gray-500 mt-12 text-sm">

        © {new Date().getFullYear()} Jodafy. Todos los derechos reservados.

      </div>

    </footer>

  )

}