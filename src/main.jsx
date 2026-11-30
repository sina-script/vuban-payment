import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { StrictMode } from "react";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
<Toaster 
  toastOptions={{ 
    duration: 3000, 
    position: "top-center",
    style: {
      background: '#333333',
      color: '#ffffff',
      borderRadius: '8px',
      padding: '12px 16px',
    },
  }} 
/>
  </StrictMode>,
);
