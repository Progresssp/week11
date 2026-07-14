import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand" end>
        <span className="brand-mark">C</span>
        <span>
          The Catalog
          <br />
          <span className="brand-sub">Course Index</span>
        </span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/category/Beginner">Beginner</NavLink>
        <NavLink to="/category/Intermediate">Intermediate</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
