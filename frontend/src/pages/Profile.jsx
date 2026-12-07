import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";
import VlogCard from "../components/VlogCard.jsx";
import AddVlogModal from "../components/AddVlogModal.jsx";

export default function Profile() {
    const { user, token, logout } = useAuth();
    const [vlogs, setVlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        async function loadMyVlogs() {
            try {
                const data = await apiRequest("/vlogs/mine", { token });
                setVlogs(data.vlogs);
            } catch (err) {
                if (err.status === 401) {
                    logout();
                    return;
                }
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadMyVlogs();
    }, [token, logout]);

    function handleCreated(vlog) {
        setVlogs([vlog, ...vlogs]);
        setShowModal(false);
        setMessage("Vlog posted successfully!");
    }

    //replaces one vlog in the list after a like/unlike
    function handleUpdate(updated) {
        setVlogs(vlogs.map((v) => (v._id === updated._id ? updated : v)));
    }

    return (
        <section className="page profile">
            <div className="profile-top">
                <div className="card profile-card">
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </div>
                <button className="primary-button" onClick={() => setShowModal(true)}>Posteaza un vlog acum!</button>
            </div>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}

            <h2 className="section-title">My vlogs</h2>
            {loading && <p>Loading...</p>}
            {!loading && vlogs.length === 0 && <p>N-ai postat vloguri inca. FA-O!.</p>}

            <div className="vlog-grid">
                {vlogs.map((vlog) => (
                    <VlogCard key={vlog._id} vlog={vlog} onUpdate={handleUpdate} />
                ))}
            </div>

            {showModal && (
                <AddVlogModal onClose={() => setShowModal(false)} onCreated={handleCreated} />
            )}
        </section>
    );
}