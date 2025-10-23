import { useState } from 'react';

import './App.css';
import SeuNome from '../components/SeuNome';
import Salve from '../components/Salve';

function App() {
    const [nome, setNome] = useState("");
    return (
      <div className="App">
        <h1>This is State Lift.</h1>
        <SeuNome nome={nome} setNome={setNome} />
        <Salve nome={nome}/>
        {nome && (
          <p>Teu nome é <span>{nome}</span> mesmo?</p>
          )}
      </div>
    )
}

export default App
