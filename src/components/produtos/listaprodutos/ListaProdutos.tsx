import { useEffect, useState } from "react"
import { buscar } from "../../../services/Service"
import type { Produto } from "../../../models/Produto"
import CardProduto from "../cardproduto/Cardproduto"
import { Link } from "react-router-dom"

function ListaProdutos() {

  const [produtos, setProdutos] = useState<Produto[]>([])

  async function buscarProdutos() {
    await buscar("/produtos", setProdutos)
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  return (
    <div className="container mx-auto my-10 px-4">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-blue-600">
          Lista de Produtos
        </h1>

        <Link
          to="/cadastrarProduto"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Novo Produto
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {produtos.map(produto => (
          <CardProduto key={produto.id} produto={produto} />
        ))}
      </div>

    </div>
  )
}

export default ListaProdutos