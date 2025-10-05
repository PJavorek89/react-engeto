import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <Link to="/">Domovská stránka</Link>
      <Link to="/apipage">API</Link>
      <Link to="/errorpage">Neexistující stránka</Link>
    </div>
  );
};

export default Header;
