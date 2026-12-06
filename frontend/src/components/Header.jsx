import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <header className="header">
        <Link to="/" className="logo">IT VLOGS</Link>
        <nav className="nav">
            <NavLink to="/vlogs">Vlogs</NavLink>
            {isLoggedIn ? (
            <>
                <NavLink to="/profile">Profile</NavLink>
                <button className="nav-button" onClick={handleLogout}>Logout</button>
            </>
            ) : (
            <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
            </>
            )}
        </nav>
        </header>
    );
}