/**
 * Decodifica (sin verificar firma — la verificación real la hace el Gateway)
 * el payload de un JWT, solo para leer name/email/sub y mostrarlos en el Header.
 * KISS: evita traer una librería completa de JWT solo para esto.
 */
export function jwtDecode(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const json = decodeURIComponent(
    atob(base64)
      .split('')
      .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, '0')}`)
      .join(''),
  );
  return JSON.parse(json);
}
