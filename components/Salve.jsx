function Salve({ nome}){
  function gerarSalve(algumNome){
    return `Salve ${algumNome}, suave?`
  }
    return(
      <> 
         {nome && <p>{gerarSalve(nome)}</p>}
      </>
    )
}
export default Salve