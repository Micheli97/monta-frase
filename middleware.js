// Protege a área do professor com usuário e senha (Basic Auth).
// Configure no Vercel: Settings → Environment Variables → PROFESSOR_USUARIO e PROFESSOR_SENHA.
export const config = { matcher: ["/professor", "/professor.html"] };

const next = () => new Response(null, { headers: { "x-middleware-next": "1" } });
const deny = () =>
  new Response("Acesso restrito ao professor.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Professor", charset="UTF-8"' },
  });

export default function middleware(request) {
  const user = process.env.PROFESSOR_USUARIO;
  const pass = process.env.PROFESSOR_SENHA;
  if (!user || !pass) return deny(); // sem senha configurada, ninguém entra

  const header = request.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme !== "Basic" || !encoded) return deny();

  let decoded = "";
  try { decoded = atob(encoded); } catch { return deny(); }
  const i = decoded.indexOf(":");
  if (i < 0) return deny();
  if (decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) return next();
  return deny();
}
