import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";
import VlogCard from "../components/VlogCard.jsx";
import FiltersMenu from "../components/FiltersMenu.jsx";

export default function Vlogs() {
    const [vlogs, setVlogs] = useState([]);
    const [topVlogs, setTopVlogs] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [topVersion, setTopVersion] = useState(0)
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;
        apiRequest("/vlogs/top?limit=3")
            .then((data) => {
                if (!ignore) setTopVlogs(data.vlogs);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            });
        return () => {
            ignore = true;
        };
    }, [topVersion]);

    useEffect(() => {
        let ignore = false;
        const query = selectedTags.length > 0
            ? `?tags=${encodeURIComponent(selectedTags.join(","))}`
            : "";

        setLoading(true);
        apiRequest(`/vlogs${query}`)
            .then((data) => {
                if (!ignore) {
                    setVlogs(data.vlogs);
                    setError("");
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [selectedTags]);

    function handleUpdate(updated) {
        const replace = (list) => list.map((v) => (v._id === updated._id ? updated : v));
        setVlogs(replace);
        setTopVlogs(replace);
        setTopVersion((v) => v + 1);
    }

    function removeTag(tag) {
        setSelectedTags(selectedTags.filter((t) => t !== tag));
    }

    return (
        <section className="page vlogs-page">
            {error && <p className="error">{error}</p>}

            <h2 className="section-title">Cele mai misto vloguri</h2>
            {topVlogs.length === 0 ? (
                <p>Niciun vlog deocamdata...</p>
            ) : (
                <div className="vlog-grid leaderboard">
                    {topVlogs.map((vlog, index) => (
                        <div className="rank-item" key={vlog._id}>
                            <span className="rank">#{index + 1}</span>
                            <VlogCard vlog={vlog} onUpdate={handleUpdate} />
                        </div>
                    ))}
                </div>
            )}

            <div className="vlogs-header">
                <h2 className="section-title">VlogIT</h2>
                <FiltersMenu selectedTags={selectedTags} onChange={setSelectedTags} />
            </div>

            {selectedTags.length > 0 && (
                <ul className="tag-list">
                    {selectedTags.map((tag) => (
                        <li key={tag} className="tag">
                            #{tag}
                            <button className="tag-remove" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>×</button>
                        </li>
                    ))}
                </ul>
            )}

            {loading && <p>Loading...</p>}
            {!loading && vlogs.length === 0 && <p>Nu exista vloguri cu aceste filtre</p>}

            <div className="vlog-grid">
                {vlogs.map((vlog) => (
                    <VlogCard key={vlog._id} vlog={vlog} onUpdate={handleUpdate} />
                ))}
            </div>
        </section>
    );
}