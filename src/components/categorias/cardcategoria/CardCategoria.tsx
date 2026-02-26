import { Link } from "react-router-dom"
import type { Categoria } from "../../../models/Categoria"

interface CardProps {
  categoria: Categoria
}

function CardCategoria({ categoria }: CardProps) {

  return (
    <div className="bg-white border rounded-lg shadow-md p-6 hover:shadow-lg transition">

      <h2 className="text-xl font-semibold text-emerald-600 mb-2">
        {categoria.nome}
      </h2>

      <p className="text-gray-600 mb-4">
        {categoria.descricao}
      </p>

      <div className="flex justify-between">

        <Link 
          to={`/editarCategoria/${categoria.id}`}
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
        >
          Editar
        </Link>

        <Link 
          to={`/deletarCategoria/${categoria.id}`}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
        >
          Deletar
        </Link>

      </div>

    </div>
  )
}

export default CardCategoria