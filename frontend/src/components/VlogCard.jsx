import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";

//onUpdate(updatedVlog) lets the parent page replace this vlog in its list
export default function VlogCard({ vlog, onUpdate }) {
    const { user, token, isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    //likedBy holds user ids as strings; user.id comes from the login response
    const liked = isLoggedIn && vlog.likedBy.includes(user.id);

    async function handleLike() {
        if (!isLoggedIn) {
            navigate("/login"); //only logged-in users can like
            return;
        }

        setBusy(true);
        setError("");
        try {
            const data = await apiRequest(`/vlogs/${vlog._id}/like`, { method: "POST", token });
            onUpdate({ ...vlog, likes: data.likes, likedBy: data.likedBy });
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <article className="vlog-card">
            <h3>{vlog.title}</h3>
            <p className="vlog-author">by {vlog.author?.name ?? "unknown"}</p>
            <p className="vlog-description">{vlog.description}</p>

            {vlog.tags.length > 0 && (
                <ul className="tag-list">
                    {vlog.tags.map((tag) => <li key={tag} className="tag">#{tag}</li>)}
                </ul>
            )}

            <button
                className={liked ? "like-button liked" : "like-button"}
                onClick={handleLike}
                disabled={busy}
                aria-pressed={liked}
            >
                {liked ? "♥" : "♡"} {vlog.likes}
            </button>
            {error && <p className="error">{error}</p>}
        </article>
    );
}