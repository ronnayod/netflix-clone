import React from 'react'; // Removed curly braces
import ReactDOM from 'react-dom/client'; // Corrected casing and removed curly braces
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';

// Use ReactDOM with a capital 'DOM'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);