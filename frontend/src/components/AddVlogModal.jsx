import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";

const emptyForm = { title: "", description: "", tags: "" };

export default function AddVlogModal({ onClose, onCreated }) {
    const { token } = useAuth();
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await apiRequest("/vlogs", { method: "POST", body: form, token });
            onCreated(data.vlog);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal card" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

                <form className="form" onSubmit={handleSubmit}>
                    <h2>Post a vlog</h2>
                    <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
                    <textarea name="description" placeholder="What happened?" rows={4} value={form.description} onChange={handleChange} required />
                    <input name="tags" placeholder="Tags, separated by commas (travel, gaming)" value={form.tags} onChange={handleChange} />

                    {error && <p className="error">{error}</p>}

                    <button type="submit" disabled={loading}>{loading ? "Posting..." : "Post vlog"}</button>
                </form>
            </div>
        </div>
    );
}