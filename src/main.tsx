import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "@/utils/theme";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
