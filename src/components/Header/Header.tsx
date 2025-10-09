import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div>
        <Link to="/">Domovská stránka</Link>
      </div>
      <div>
        <Link to="/apipage">API</Link>
      </div>
      <div>
        <Link to="/errorpage">Neexistující stránka</Link>
      </div>
    </div>
  );
};

export default Header;
