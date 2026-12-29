import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="brand" to="/">
        <span className="brand-mark">LF</span>
        <span>Campus Lost &amp; Found</span>
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
