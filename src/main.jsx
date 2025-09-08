import { createRoot } from 'react-dom/client'
import './index.css'
// --- INICIO DE LA CONFIGURACIÓN DE BOOTSTRAP ---
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// --- INICIO DE LA CONFIGURACIÓN DE PRIMEREACT ---
import 'primereact/resources/themes/saga-blue/theme.css';   
// 2. Estilos base de PrimeReact
import 'primereact/resources/primereact.min.css';
// 3. Iconos de PrimeIcons
import 'primeicons/primeicons.css';
// 4. (Opcional pero recomendado) PrimeFlex para el layout
import 'primeflex/primeflex.css';
// --- FIN DE LA CONFIGURACIÓN ---

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)
