import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { API_URL } from "../api.js";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useAuth();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Login failed");
                return;
            }

            login(data.user, data.token); //saves to state + localStorage
            navigate("/profile");
        } catch {
            setError("Server unresponsive");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page">
            <form className="card form" onSubmit={handleSubmit}>
                <h1>Sign in</h1>

                {location.state?.message && <p className="success">{location.state.message}</p>}

                <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

                {error && <p className="error">{error}</p>}

                <button type="submit" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
                <p>Don't have an account? <Link to="/register">Register</Link></p>
            </form>
        </section>
    );
}