import { useEffect, useState, type ChangeEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { type Categoria } from "../../../models/Categoria"
import { buscar, cadastrar, atualizar } from "../../../services/Service"

function FormularioCategoria() {

  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: "",
    descricao: ""
  })

  async function buscarCategoriaPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarCategoriaPorId(id)
    }
  }, [id])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault()

    if (id !== undefined) {
      await atualizar(`/categorias`, categoria)
    } else {
      await cadastrar(`/categorias`, categoria)
    }

    navigate("/categorias")
  }

  return (
    <div className="container mx-auto my-10 px-4 max-w-md">

      <h1 className="text-2xl font-bold text-center mb-6">
        {id ? "Editar Categoria" : "Cadastrar Categoria"}
      </h1>

      <form onSubmit={gerarNovaCategoria} className="flex flex-col gap-4">

        <input
          type="text"
          placeholder="Nome"
          name="nome"
          value={categoria.nome}
          onChange={atualizarEstado}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Descrição"
          name="descricao"
          value={categoria.descricao}
          onChange={atualizarEstado}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700"
        >
          {id ? "Atualizar" : "Cadastrar"}
        </button>

      </form>

    </div>
  )
}

export default FormularioCategoria