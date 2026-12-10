import { StrictMode } from 'react';
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from './context/CartContext.jsx';
import './index.css'
import App from './App.jsx'

// Create the React root and mount the application into the HTML root element.
ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Provide cart, order, and menu state to all child components. */}
    <CartProvider>
      {/* Enable client-side routing for the application. */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>
)
