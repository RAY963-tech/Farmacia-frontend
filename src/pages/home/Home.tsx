import banner from "../../assets/banner.svg.jpg"
import CatalogoBanner from "../../assets/Catalogobanner.png"

function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="relative w-full h-100
      px">
        <img
          src={banner}
          alt="Cisfarm"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-emerald-900/70 flex flex-col justify-center items-center text-white text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Cisfarm 💊
          </h1>

          <p className="text-lg mb-6 max-w-xl">
            Sua saúde, nosso compromisso. Sistema moderno para gerenciamento de produtos e categorias.
          </p>
        </div>
      </div>

      <div className="container mx-auto py-16 px-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Sobre a Cisfarm
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto">
          A Cisfarm é uma farmácia dedicada a oferecer qualidade, organização e tecnologia para facilitar o gerenciamento de produtos e categorias de forma eficiente e segura.
        </p>
      </div>

      <div className="bg-white py-12">
        <div className="container mx-auto grid md:grid-cols-3 gap-8 text-center px-6">

          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Atendimento Confiável
            </h3>
            <p className="text-gray-600">
              Compromisso com a saúde e bem-estar.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Organização Digital
            </h3>
            <p className="text-gray-600">
              Sistema simples para controle de produtos.
            </p>
          </div>

          <div className="p-6 border rounded-lg">
            <h3 className="text-xl font-semibold text-emerald-600 mb-3">
              Qualidade Garantida
            </h3>
            <p className="text-gray-600">
              Produtos certificados e confiáveis.
            </p>
          </div>

        </div>
      </div>

      <div className="bg-emerald-50 py-16">
        <div className="container mx-auto px-6">
          <img
            src={CatalogoBanner}
            alt="Catálogo de Produtos Cisfarm"
            className="w-full rounded-xl shadow-lg"
          />
        </div>
      </div>

    </div>
  )
}

export default Home