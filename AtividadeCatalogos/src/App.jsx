import { useEffect, useMemo, useState } from "react";
import "./App.css";

import livrosBase from "./data/livros.json";

import Header from "./components/Header";
import Footer from "./components/Footer";
import CampoBusca from "./components/CampoBusca";
import FiltroCategoria from "./components/FiltroCategoria";
import FiltroStatus from "./components/FiltroStatus";
import PainelEstatisticas from "./components/PainelEstatisticas";
import ListaLivros from "./components/ListaLivros";

function App() {
  const [busca, setBusca] = useState("");
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
  const [statusAtivo, setStatusAtivo] = useState("Todos");

  const [favoritos, setFavoritos] = useState(() => {
    const salvos = localStorage.getItem("biblioteca-viva:favoritos");
    return salvos ? JSON.parse(salvos) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "biblioteca-viva:favoritos",
      JSON.stringify(favoritos)
    );
  }, [favoritos]);

  const categorias = useMemo(() => {
    return [...new Set(livrosBase.map((livro) => livro.categoria))].sort();
  }, []);

  const livrosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return livrosBase.filter((livro) => {
      const texto = [
        livro.titulo,
        livro.autor,
        livro.categoria,
        ...livro.tags,
      ]
        .join(" ")
        .toLowerCase();

      const okBusca = texto.includes(termo);
      const okCategoria =
        categoriaAtiva === "Todas" || livro.categoria === categoriaAtiva;
      const okStatus =
        statusAtivo === "Todos" || livro.status === statusAtivo;

      return okBusca && okCategoria && okStatus;
    });
  }, [busca, categoriaAtiva, statusAtivo]);

  function alternarFavorito(id) {
    setFavoritos((antigos) =>
      antigos.includes(id)
        ? antigos.filter((i) => i !== id)
        : [...antigos, id]
    );
  }

  return (
    <>
      <Header />

      <main className="pagina">
        <section className="hero">
          <h1>Catálogo Digital de Livros</h1>
          <p>Encontre seus livros favoritos.</p>
        </section>

        <PainelEstatisticas
          total={livrosBase.length}
          exibidos={livrosFiltrados.length}
          favoritos={favoritos.length}
          categorias={categorias.length}
        />

        <section className="filtros">
          <CampoBusca valor={busca} aoAlterar={setBusca} />

          <FiltroCategoria
            categorias={categorias}
            valor={categoriaAtiva}
            aoAlterar={setCategoriaAtiva}
          />

          <FiltroStatus
            valor={statusAtivo}
            aoAlterar={setStatusAtivo}
          />
        </section>

        <ListaLivros
          livros={livrosFiltrados}
          favoritos={favoritos}
          aoAlternarFavorito={alternarFavorito}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;