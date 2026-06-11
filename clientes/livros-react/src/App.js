import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import LivroLista from './LivroLista';
import LivroDados from './LivroDados';
import Navegacao from './Navegacao';

function App() {
  return (
     <BrowserRouter>
      <Navegacao /> 
      <Routes>
        <Route path="/" element={<LivroLista />} />
        <Route path="/dados" element={<LivroDados />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
