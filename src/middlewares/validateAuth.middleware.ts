import { NextFunction, Request, Response } from 'express';
const validLogin = (value: unknown): value is { email: string; password: string } => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const body = value as Record<string, unknown>;
  return Object.keys(body).every((key) => key === 'email' || key === 'password') &&
    typeof body.email === 'string' && body.email.length <= 255 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email) &&
    typeof body.password === 'string' && Buffer.byteLength(body.password, 'utf8') > 0 &&
    Buffer.byteLength(body.password, 'utf8') <= 72;
};
export const validateLoginPayload = (req: Request, res: Response, next: NextFunction): void => {
  if (!validLogin(req.body)) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR',
      error: 'Debes enviar un correo válido y una contraseña de hasta 72 bytes.' });
    return;
  }
  next();
};
