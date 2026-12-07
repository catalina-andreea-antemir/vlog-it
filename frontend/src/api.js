export const API_URL = "http://localhost:5005/api";

export async function apiRequest(path, { method = "GET", body, token } = {}) {
    const headers = {};
    if (body) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = `Bearer ${token}`;

    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new Error("Server unresponsive");
    }

    const data = await res.json().catch(() => ({})); //some error pages are not JSON

    if (!res.ok) {
        const error = new Error(data.message || `Request failed (${res.status})`);
        error.status = res.status; //lets pages react to 401 (expired token)
        throw error;
    }
    return data;
}