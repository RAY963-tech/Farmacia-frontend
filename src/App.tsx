import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/navbar/Navbar"
import Footer from "./components/footer/Footer"
import Home from "./pages/home/Home"
import ListaCategorias from "./components/categorias/listacategorias/ListaCategorias"
import FormularioCategoria from "./components/categorias/formulariocategoria/FormularioCategoria"
import DeletarCategoria from "./components/categorias/deletarcategoria/DeletarCategoria"
import DeletarProduto from "./components/produtos/deletarproduto/DeletarProduto"
import ListaProdutos from "./components/produtos/listaprodutos/ListaProdutos"
import FormularioProduto from "./components/produtos/formularioproduto/FormularioProduto"


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/categorias" element={<ListaCategorias />}  />
       <Route path="/cadastrarCategoria" element={<FormularioCategoria />} />
       <Route path="/editarCategoria/:id" element={<FormularioCategoria />} />
       <Route path="/deletarCategoria/:id" element={<DeletarCategoria />} />

      <Route path="/produtos" element={<ListaProdutos />} />
      <Route path="/cadastrarProduto" element={<FormularioProduto />} />
      <Route path="/editarProduto/:id" element={<FormularioProduto />} />
      <Route path="/deletarProduto/:id" element={<DeletarProduto />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App