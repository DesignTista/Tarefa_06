function SeuNome({ nome, setNome }) {

  return(
    <div>
      <p>Digite seu nome:</p>
      <input 
        type="text"
        placeholder="Qual o seu nome?" 
        onChange={(e) => setNome(e.target.value)}
        value={nome}
      />
    </div>
  )
}
export default SeuNome;