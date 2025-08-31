// navbar is not a page but a component//rfce
import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return ()
    <div className="navbar"> ``
      <div className="toggleButton">
    <button> </button>
  </div>
  <div className="links">
    <Link to="/">Home</Link>
    <Link to="/About">About</Link>
    <Link to="/Contact">Contact</Link>  
    </div>
 </div>
    );
}

export default Navbar;