import { useNavigate, useParams } from "react-router-dom"
import { deletar } from "../../../services/Service"

function DeletarCategoria() {

  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  async function deletarCategoria() {
    if (id !== undefined) {
      await deletar(`/categorias/${id}`)
    }
    navigate("/categorias")
  }

  return (
    <div className="container mx-auto my-10 text-center">

      <h1 className="text-2xl font-bold mb-6">
        Deseja deletar essa categoria?
      </h1>

      <div className="flex justify-center gap-4">

        <button
          onClick={deletarCategoria}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Sim
        </button>

        <button
          onClick={() => navigate("/categorias")}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Não
        </button>

      </div>

    </div>
  )
}

export default DeletarCategoria