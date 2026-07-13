import { Link, NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Course Catalog
      </Link>

      <div className="nav-links">
        <NavLink to="/category/Beginner">
          Beginner
        </NavLink>

        <NavLink to="/category/Intermediate">
          Intermediate
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;