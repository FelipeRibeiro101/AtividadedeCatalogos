function CampoBusca({ valor, aoAlterar }) {
    return (
      <label className="campo-busca">
        <span>Buscar livros</span>
  
        <input
          type="search"
          value={valor}
          onChange={(evento) => aoAlterar(evento.target.value)}
          placeholder="Ex.: Fausto, Dostoiévski, Filosofia..."
        />
      </label>
    );
  }
  
  export default CampoBusca;