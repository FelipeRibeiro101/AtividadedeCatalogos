function CardLivro({ livro, favorito, aoAlternarFavorito }) {
    return (
      <article className="card-livro">
        <div className="card-conteudo">
          <div className="card-topo">
            <h2>{livro.titulo}</h2>
  
            <button
              className="botao-favorito"
              onClick={() => aoAlternarFavorito(livro.id)}
              title={
                favorito
                  ? "Remover dos favoritos"
                  : "Adicionar aos favoritos"
              }
            >
              {favorito ? "★" : "☆"}
            </button>
          </div>
  
          <p className="autor">
            <strong>Autor:</strong> {livro.autor}
          </p>
  
          <p>
            <strong>Categoria:</strong> {livro.categoria}
          </p>
  
          <p>
            <strong>Status:</strong> {livro.status}
          </p>
  
          <p>
            <strong>Páginas:</strong> {livro.paginas}
          </p>
  
          <p>
            <strong>Nota:</strong> {livro.nota} / 5
          </p>
  
          <p className="descricao">
            {livro.descricao}
          </p>
  
          <div className="tags">
            {livro.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    );
  }
  
  export default CardLivro;