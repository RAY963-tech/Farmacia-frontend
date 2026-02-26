import axios from "axios"

const api = axios.create({
  baseURL: "https://farmacia-js12.onrender.com/"
})

export const buscar = async <T>(
  url: string,
  setDados: React.Dispatch<React.SetStateAction<T>>
) => {
  const resposta = await api.get(url)
  setDados(resposta.data)
}

export const cadastrar = async <T>(url: string, dados: T) => {
  return await api.post(url, dados)
}

export const atualizar = async <T>(url: string, dados: T) => {
  return await api.put(url, dados)
}

export const deletar = async (url: string) => {
  return await api.delete(url)
}