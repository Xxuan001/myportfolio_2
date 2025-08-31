import './App.css';
import { BrowserRouter as Router, Routes,Route } from "react-router-dom";

//all the pages created for later click to go to
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';  


function App() {
  return (
    
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={< Home />} />
          <Route path="/About" element={< About />} />
          <Route path="/Contact" element={< Contact />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
