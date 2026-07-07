import CardLivro from "./CardLivro";
import EmptyState from "./EmptyState";

function ListaLivros({
  livros,
  favoritos,
  aoAlternarFavorito
}) {
  if (livros.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="lista-livros" id="catalogo">
      {livros.map((livro) => (
        <CardLivro
          key={livro.id}
          livro={livro}
          favorito={favoritos.includes(livro.id)}
          aoAlternarFavorito={aoAlternarFavorito}
        />
      ))}
    </section>
  );
}

export default ListaLivros;