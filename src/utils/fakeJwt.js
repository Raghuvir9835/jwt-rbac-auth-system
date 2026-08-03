/**
 * Utility for generating, encoding, decoding, and validating simulated JSON Web Tokens (JWT)
 * Standard JWT format: header.payload.signature
 */

// Helper: UTF-8 safe Base64 encode
const base64UrlEncode = (str) => {
  return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (match, p1) => {
    return String.fromCharCode('0x' + p1);
  }))
  .replace(/\+/g, '-')
  .replace(/\//g, '_')
  .replace(/=+$/, '');
};

// Helper: Base64 decode
const base64UrlDecode = (str) => {
  let output = str.replace(/-/g, '+').replace(/_/g, '/');
  switch (output.length % 4) {
    case 0: break;
    case 2: output += '=='; break;
    case 3: output += '='; break;
    default: throw new Error('Illegal base64url string!');
  }
  return decodeURIComponent(
    Array.prototype.map.call(atob(output), (c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join('')
  );
};

/**
 * Generates a mock JWT token string for a user payload
 * @param {Object} userData - { id, name, username, role }
 * @param {number} expiresInMinutes - Token TTL in minutes (default 60)
 * @returns {string} Signed-looking JWT token string
 */
export const generateFakeJwt = (userData, expiresInMinutes = 60) => {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const currentTimeSeconds = Math.floor(Date.now() / 1000);
  const expirationTimeSeconds = currentTimeSeconds + (expiresInMinutes * 60);

  const payload = {
    id: userData.id,
    name: userData.name,
    username: userData.username,
    role: userData.role,
    iat: currentTimeSeconds,
    exp: expirationTimeSeconds
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  // Simulated HMAC-SHA256 signature representation for frontend lab demo
  const mockSignature = base64UrlEncode(`secret_key_signed_${userData.username}_${expirationTimeSeconds}`);

  return `${encodedHeader}.${encodedPayload}.${mockSignature}`;
};

/**
 * Decodes a JWT token payload
 * @param {string} token 
 * @returns {Object|null} Decoded JSON payload
 */
export const decodeFakeJwt = (token) => {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token structure');
    }
    const payloadJson = base64UrlDecode(parts[1]);
    return JSON.parse(payloadJson);
  } catch (error) {
    console.error('Error decoding JWT token:', error);
    return null;
  }
};

/**
 * Checks if a JWT token is expired
 * @param {string} token 
 * @returns {boolean} True if expired or invalid
 */
export const isJwtExpired = (token) => {
  const decoded = decodeFakeJwt(token);
  if (!decoded || !decoded.exp) return true;
  
  const currentTimeSeconds = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTimeSeconds;
};
