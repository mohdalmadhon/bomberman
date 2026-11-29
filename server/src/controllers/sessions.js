
export function sessionsHandler(req, res) {
    const id = crypto.randomUUID();
    document.cookie = `id={id}`;
}