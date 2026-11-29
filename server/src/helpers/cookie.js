export function writeCookie(res, name, value, exdays = 7) {
  res.cookie(name, value, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: exdays * 24 * 60 * 60 * 1000
  })
}