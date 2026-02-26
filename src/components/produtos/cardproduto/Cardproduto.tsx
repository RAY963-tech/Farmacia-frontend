import { Link } from "react-router-dom"
import type { Produto } from "../../../models/Produto"

interface Props {
  produto: Produto
}

function CardProduto({ produto }: Props) {

  return (
    <div className="bg-white border rounded-lg shadow-md p-6 hover:shadow-lg transition">

      <h2 className="text-xl font-semibold text-blue-600 mb-2">
        {produto.nome}
      </h2>

      <p className="text-gray-600 mb-2">
        {produto.descricao}
      </p>

      <p className="font-bold text-emerald-600 mb-2">
        R$ {produto.preco}
      </p>

      <p className="text-sm text-gray-500 mb-4">
        Categoria: {produto.categoria?.nome}
      </p>

      <div className="flex justify-between">

        <Link
          to={`/editarProduto/${produto.id}`}
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
        >
          Editar
        </Link>

        <Link
          to={`/deletarProduto/${produto.id}`}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
        >
          Deletar
        </Link>

      </div>

    </div>
  )
}

export default CardProduto