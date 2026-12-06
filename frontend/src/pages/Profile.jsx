import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
    const { user } = useAuth();
    return (
        <section className="page">
            <h1>Hello, {user.name}!</h1>
            <p>{user.email} · {user.phone}</p>
        </section>
    );
}