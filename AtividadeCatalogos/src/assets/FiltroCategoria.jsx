function FiltroCategoria({ categorias, valor, aoAlterar }) {
    return (
      <label className="filtro-categoria">
        <span>Categoria</span>
  
        <select
          value={valor}
          onChange={(evento) => aoAlterar(evento.target.value)}
        >
          <option value="Todas">Todas</option>
  
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </label>
    );
  }
  
  export default FiltroCategoria;