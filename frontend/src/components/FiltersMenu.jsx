import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

export default function FiltersMenu({ selectedTags, onChange }) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [tags, setTags] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!open) return;

        let ignore = false;
        apiRequest(`/vlogs/tags?search=${encodeURIComponent(search)}`)
            .then((data) => {
                if (!ignore) {
                    setTags(data.tags);
                    setError("");
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            });

        return () => {
            ignore = true;
        };
    }, [open, search]);

    function toggleTag(tag) {
        if (selectedTags.includes(tag)) {
            onChange(selectedTags.filter((t) => t !== tag));
        } else {
            onChange([...selectedTags, tag]);
        }
    }

    return (
        <div className="filters">
            <button className="primary-button" onClick={() => setOpen(!open)}>
                Filters{selectedTags.length > 0 && ` (${selectedTags.length})`}
            </button>

            {open && (
                <div className="filters-menu card">
                    <input
                        type="search"
                        placeholder="Search tags..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {error && <p className="error">{error}</p>}

                    {tags.length === 0 ? (
                        <p>No tags found.</p>
                    ) : (
                        <ul className="filters-list">
                            {tags.map((tag) => (
                                <li key={tag}>
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={selectedTags.includes(tag)}
                                            onChange={() => toggleTag(tag)}
                                        />
                                        #{tag}
                                    </label>
                                </li>
                            ))}
                        </ul>
                    )}

                    <button className="link-button" onClick={() => onChange([])} disabled={selectedTags.length === 0}>
                        Clear filters
                    </button>
                </div>
            )}
        </div>
    );
}