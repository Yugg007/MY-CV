import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Portfolio from "./Components/Portfolio";
import Project from "./Components/Project";
import ColorModeProvider from "./context/ColorModeContextProvider";

function App() {
  return (
    <ColorModeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/project/:id" element={<Project />} />
        </Routes>
      </Router>
    </ColorModeProvider>
  );
}

export default App;
