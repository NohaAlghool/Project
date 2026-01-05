import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// JS (اختياري لو هتستخدمي مكونات زي Modal)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
