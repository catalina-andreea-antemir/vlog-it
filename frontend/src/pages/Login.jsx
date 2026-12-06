import { useLocation } from "react-router";

export default function Login() {
    const location = useLocation();
    return (
        <section className="page">
        <h1>Login</h1>
        {location.state?.message && <p className="success">{location.state.message}</p>}
        </section>
    );
}