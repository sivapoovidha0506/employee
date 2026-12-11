import React from "react";
import ReactDOM from "react-dom/client";
import App from './App'
import "./index.css";
import 'bootstrap/dist/css/bootstrap.min.css'
import { Provider } from "react-redux";
import { store } from "./components/store"
 import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
    <AuthProvider>
    <Provider store={store}>
      <App />
      </Provider>
   </AuthProvider>
   </BrowserRouter>
  </React.StrictMode>
  
);
