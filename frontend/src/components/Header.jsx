import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    function closeMenu() {
        setMenuOpen(false);
    }

    function handleLogout() {
        logout();
        closeMenu();
        navigate("/");
    }

    return (
        <header className="header">
            <Link to="/" className="logo" onClick={closeMenu}>
                Vlog <img className="logo-img" src="/images/logo.png" alt="IT" />
            </Link>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Deschide meniul"
                aria-expanded={menuOpen}
            >
                ☰
            </button>

            <nav className={menuOpen ? "nav open" : "nav"}>
                <NavLink to="/vlogs" onClick={closeMenu}>Vloguri</NavLink>
                {isLoggedIn ? (
                    <>
                        <NavLink to="/profile" onClick={closeMenu}>Profil</NavLink>
                        <button className="nav-button" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
                        <NavLink to="/register" onClick={closeMenu}>Register</NavLink>
                    </>
                )}
            </nav>
        </header>
    );
}