function FiltroStatus({ valor, aoAlterar }) {
    return (
      <div className="filtro-status">
        <span>Status de leitura</span>
  
        <div className="status-opcoes">
          <button
            type="button"
            className={valor === "Todos" ? "ativo" : ""}
            onClick={() => aoAlterar("Todos")}
          >
            Todos
          </button>
  
          <button
            type="button"
            className={valor === "Lido" ? "ativo" : ""}
            onClick={() => aoAlterar("Lido")}
          >
            Lido
          </button>
  
          <button
            type="button"
            className={valor === "Lendo" ? "ativo" : ""}
            onClick={() => aoAlterar("Lendo")}
          >
            Lendo
          </button>
  
          <button
            type="button"
            className={valor === "Quero ler" ? "ativo" : ""}
            onClick={() => aoAlterar("Quero ler")}
          >
            Quero ler
          </button>
        </div>
      </div>
    );
  }
  
  export default FiltroStatus;