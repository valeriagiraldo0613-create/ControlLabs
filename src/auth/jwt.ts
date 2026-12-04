import jwt, { JwtPayload } from 'jsonwebtoken';
import { AuthenticatedUser } from './authenticated-user';
import { isUserRole } from './roles';

const ISSUER = 'controllabs-api';
const AUDIENCE = 'controllabs-client';
export const TOKEN_LIFETIME_SECONDS = 900;

const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
    throw new Error('JWT_SECRET debe tener al menos 32 bytes.');
  }
  return secret;
};

export const createAccessToken = (user: AuthenticatedUser): string =>
  jwt.sign({ email: user.email, rol: user.rol }, getSecret(), {
    algorithm: 'HS256', expiresIn: TOKEN_LIFETIME_SECONDS,
    issuer: ISSUER, audience: AUDIENCE, subject: user.id
  });

export const verifyAccessToken = (token: string): AuthenticatedUser | null => {
  const payload = jwt.verify(token, getSecret(), {
    algorithms: ['HS256'], issuer: ISSUER, audience: AUDIENCE
  }) as JwtPayload;
  if (typeof payload.sub !== 'string' || typeof payload.email !== 'string' ||
      !isUserRole(payload.rol)) return null;
  return { id: payload.sub, email: payload.email, rol: payload.rol };
};
