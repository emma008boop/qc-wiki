import Button from "../Buttons/Button";
import "./Navbar.scss";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__container">
        
        <div className="navbar__department__container"> 
          <a href="/" className="navbar__brand">
            QC 
          </a>
        </div>
        <div className="navbar__company">
          Noble union
        </div>
      </div>
    </header>
  );
}

export default Navbar;