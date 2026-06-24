import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SidebarProvider } from "./context/SidebarContext";
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
 <SidebarProvider>
  <App />
   <ToastContainer />
</SidebarProvider>
</ThemeProvider>
)
