// src/App.jsx

import Encabezado from './components/layouts/Encabezado.jsx';
import './App.css';
import Rutas from './routes/router.jsx';

function App() {
  return (
    
      <div>
      <Encabezado />
      <Rutas /> 
    </div>

     
  );
}

export default App;