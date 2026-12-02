const ROUTE_PREFIX = '/r/';
const KEY_BYTES = new TextEncoder().encode('klayver-portfolio-route-key-2026');

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(token: string): Uint8Array | null {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((token.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function computeChecksum(plain: Uint8Array): number {
  let sum = 0x5a;
  for (let i = 0; i < plain.length; i++) {
    sum = (sum + plain[i]! * (i + 3)) & 0xff;
  }
  return sum;
}

/**
 * Codifica uma rota interna (ex.: '/sobre', '/projetos/hunter') em um caminho opaco '/r/<token>'.
 * A rota inicial '/' permanece '/'.
 */
export function encodeRoute(internalPath: string): string {
  if (!internalPath || internalPath === '/') return '/';

  const [pathOnly, query] = internalPath.split('?');
  const normalized = pathOnly!.startsWith('/') ? pathOnly! : `/${pathOnly!}`;
  if (normalized === '/') {
    return query ? `/?${query}` : '/';
  }

  const plain = new TextEncoder().encode(normalized);
  const csum = computeChecksum(plain);
  const cipher = new Uint8Array(plain.length + 1);
  cipher[0] = csum ^ KEY_BYTES[0]!;

  for (let i = 0; i < plain.length; i++) {
    const j = i + 1;
    cipher[j] = plain[i]! ^ KEY_BYTES[j % KEY_BYTES.length]! ^ ((csum + j * 29) & 0xff);
  }

  const encoded = `${ROUTE_PREFIX}${toBase64Url(cipher)}`;
  return query ? `${encoded}?${query}` : encoded;
}

/**
 * Decodifica um token de rota opaca de volta para a rota interna original.
 * Retorna null se o token for inválido ou adulterado.
 */
export function decodeRouteToken(token: string): string | null {
  const cipher = fromBase64Url(token);
  if (!cipher || cipher.length < 2) return null;

  const csum = cipher[0]! ^ KEY_BYTES[0]!;
  const plain = new Uint8Array(cipher.length - 1);

  for (let i = 0; i < plain.length; i++) {
    const j = i + 1;
    plain[i] = cipher[j]! ^ KEY_BYTES[j % KEY_BYTES.length]! ^ ((csum + j * 29) & 0xff);
  }

  if (computeChecksum(plain) !== csum) {
    return null;
  }

  try {
    const decoded = new TextDecoder().decode(plain);
    return decoded.startsWith('/') ? decoded : null;
  } catch {
    return null;
  }
}
