import { useNavigate, useParams } from "react-router-dom"
import { deletar } from "../../../services/Service"

function DeletarProduto() {

  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  async function deletarProduto() {
    if (id !== undefined) {
      await deletar(`/produtos/${id}`)
    }
    navigate("/produtos")
  }

  return (
    <div className="container mx-auto my-10 text-center">

      <h1 className="text-2xl font-bold mb-6">
        Deseja deletar este produto?
      </h1>

      <div className="flex justify-center gap-4">

        <button
          onClick={deletarProduto}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Sim
        </button>

        <button
          onClick={() => navigate("/produtos")}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Não
        </button>

      </div>

    </div>
  )
}

export default DeletarProduto