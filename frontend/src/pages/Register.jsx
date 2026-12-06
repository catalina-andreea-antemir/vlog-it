import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { API_URL } from "../api.js";

const emptyForm = { name: "", phone: "", email: "", password: "", confirmPassword: "" };

export default function Register() {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    //only one header for all imputs: it uses the impu's name atribute
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault(); //otherwise the browser reloads the page
        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();

            if (!res.ok) {
                // 400/409/500 : the message comes directly from backend
                setError(data.message || "Registration failed");
                return;
            }

            navigate("/login", { state: { message: "Account created successfully! Now login" } });
        } catch {
            setError("Server unresponsive");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page">
        <form className="card form" onSubmit={handleSubmit}>
            <h1>Sign up</h1>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="phone" type="tel" placeholder="Phone" value={form.phone} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <input name="confirmPassword" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={handleChange} required />

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>{loading ? "Sending..." : "Register"}</button>
            <p>Do you already have an account? <Link to="/login">Login</Link></p>
        </form>
        </section>
    );
}