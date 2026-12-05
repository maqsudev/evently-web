import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function navLinkClass({ isActive }) {
  return isActive ? "nav-link active" : "nav-link";
}

function Navbar() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Evently
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" end className={navLinkClass}>
            Tadbirlar
          </NavLink>

          {!loading && !user && (
            <>
              <NavLink to="/login" className={navLinkClass}>
                Kirish
              </NavLink>
              <NavLink to="/register" className={navLinkClass}>
                Ro‘yxatdan o‘tish
              </NavLink>
            </>
          )}

          {!loading && user && (
            <>
              <NavLink to="/my-registrations" className={navLinkClass}>
                Mening tadbirlarim
              </NavLink>
              <NavLink to="/profile" className={navLinkClass}>
                Profil
              </NavLink>
              {user.role === "admin" && (
                <NavLink to="/admin" className={navLinkClass}>
                  Admin panel
                </NavLink>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
              >
                Chiqish
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
