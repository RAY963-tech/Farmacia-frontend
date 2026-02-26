import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="w-full bg-emerald-600 text-white py-4 px-6 flex justify-between items-center">

      <Link to="/" className="font-bold text-xl hover:opacity-80">
        Cisfarm 💊
      </Link>

      <div className="flex gap-6">

        <Link to="/" className="hover:underline">
          Home
        </Link>

        <Link to="/categorias" className="hover:underline">
          Categorias
        </Link>

        <Link to="/cadastrarCategoria" className="hover:underline">
          Nova Categoria
        </Link>

        <Link to="/produtos" className="hover:underline">
          Produtos
        </Link>

        <Link to="/cadastrarProduto" className="hover:underline">
          Novo Produto
        </Link>

      </div>

    </div>
  )
}

export default Navbar