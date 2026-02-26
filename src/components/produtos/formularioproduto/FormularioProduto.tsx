import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type { Produto } from "../../../models/Produto"
import type { Categoria } from "../../../models/Categoria"
import { buscar, cadastrar, atualizar } from "../../../services/Service"

function FormularioProduto() {

  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categorias, setCategorias] = useState<Categoria[]>([])

  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: "",
    descricao: "",
    preco: 0,
    categoria: null
  })

  async function buscarCategorias() {
    await buscar("/categorias", setCategorias)
  }

  async function buscarProdutoPorId(id: string) {
    await buscar(`/produtos/${id}`, setProduto)
  }

  useEffect(() => {
    buscarCategorias()
    if (id !== undefined) {
      buscarProdutoPorId(id)
    }
  }, [id])

  function atualizarEstado(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setProduto({
      ...produto,
      [e.target.name]: e.target.value
    })
  }

  function selecionarCategoria(e: React.ChangeEvent<HTMLSelectElement>) {
    const categoriaSelecionada = categorias.find(
      categoria => categoria.id === Number(e.target.value)
    )

    setProduto({
      ...produto,
      categoria: categoriaSelecionada || null
    })
  }

  async function gerarNovoProduto(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (id !== undefined) {
      await atualizar("/produtos", produto)
    } else {
      await cadastrar("/produtos", produto)
    }

    navigate("/produtos")
  }

  return (
    <div className="container mx-auto my-10 max-w-md px-4">

      <h1 className="text-2xl font-bold text-center mb-6">
        {id ? "Editar Produto" : "Cadastrar Produto"}
      </h1>

      <form onSubmit={gerarNovoProduto} className="flex flex-col gap-4">

        <input
          type="text"
          placeholder="Nome"
          name="nome"
          value={produto.nome}
          onChange={atualizarEstado}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Descrição"
          name="descricao"
          value={produto.descricao}
          onChange={atualizarEstado}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Preço"
          name="preco"
          value={produto.preco}
          onChange={atualizarEstado}
          className="border p-2 rounded"
        />

        <select
          onChange={selecionarCategoria}
          className="border p-2 rounded"
        >
          <option value="">Selecione uma categoria</option>

          {categorias.map(categoria => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {id ? "Atualizar" : "Cadastrar"}
        </button>

      </form>

    </div>
  )
}

export default FormularioProduto