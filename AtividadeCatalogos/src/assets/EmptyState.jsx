function EmptyState() {
    return (
      <section className="empty-state">
        <h2>Nenhum livro encontrado</h2>
  
        <p>
          Não foi possível encontrar nenhum livro com os filtros
          selecionados.
        </p>
  
        <p>
          Tente alterar a busca, escolher outra categoria ou mudar
          o status de leitura.
        </p>
      </section>
    );
  }
  
  export default EmptyState;