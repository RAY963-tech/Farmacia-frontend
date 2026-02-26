import { useEffect, useState } from "react"
import { buscar } from "../../../services/Service"
import type { Categoria } from "../../../models/Categoria"
import CardCategoria from "../cardcategoria/CardCategoria"

function ListaCategorias() {

  const [categorias, setCategorias] = useState<Categoria[]>([])

  async function buscarCategorias() {
    try {
      await buscar("/categorias", setCategorias)
    } catch (error) {
      console.log("Erro ao buscar categorias", error)
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  return (
    <div className="container mx-auto my-10 px-4">

      <h1 className="text-3xl font-bold text-center mb-8 text-emerald-600">
        Lista de Categorias
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categorias.map((categoria) => (
          <CardCategoria key={categoria.id} categoria={categoria} />
        ))}
      </div>

    </div>
  )
}

export default ListaCategorias