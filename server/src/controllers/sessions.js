import clients from "../websockets/clients.js";
import {writeCookie} from "../helpers/cookie.js";

export function sessionsHandler(req, res) {
    let id = req.cookies?.id;
    if (!id || !(id in clients)) {
        writeCookie(res, 'id', crypto.randomUUID(), 7);
        clients[req.cookies.id] = null;
    }
    res.json({ok: true}); 
}