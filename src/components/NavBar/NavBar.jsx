import { Link, NavLink } from "react-router-dom";
import CartWidget from "../CartWidget";

const NavBar = () => {
  return (
    <nav className="navbar">
      <Link to="/">
        <h1>Nexza Store</h1>
      </Link>
      <div className="categories">
        
        <NavLink 
          to="/category/Celulares" 
          className={({ isActive }) => isActive ? 'ActiveOption' : 'Option'}
        >
          Celulares
        </NavLink>

        <NavLink 
          to="/category/Notebooks" 
          className={({ isActive }) => isActive ? 'ActiveOption' : 'Option'}
        >
          Notebooks
        </NavLink>
      </div>
      <CartWidget />
    </nav>
  );
};

export default NavBar;