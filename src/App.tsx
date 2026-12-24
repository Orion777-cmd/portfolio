import "./App.css";
import { useEffect } from "react";
import PortfolioHome from "./components/PortfolioHome";
import { initGA, trackPageView } from "./lib/analytics";

function App() {
  useEffect(() => {
    initGA();
    trackPageView(window.location.pathname);
  }, []);

  return <PortfolioHome />;
}

export default App;
