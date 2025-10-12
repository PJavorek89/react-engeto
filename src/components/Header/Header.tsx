import { Link } from "react-router-dom";
import "../../App.css";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-button">
        <Link to="/">Domovská stránka</Link>
      </div>
      <div className="header-button">
        <Link to="/apipage">API</Link>
      </div>
    </div>
  );
};

export default Header;
