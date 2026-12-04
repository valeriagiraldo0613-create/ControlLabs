import { NextFunction, Request, Response } from 'express';
import { authService } from '../auth-container';
import { LoginDTO } from '../dtos/auth.dto';
import { DomainError } from '../errors/domain.error';

export class AuthController {
  static login = async (req: Request<Record<string,string>, unknown, LoginDTO>,
    res: Response, next: NextFunction): Promise<void> => {
    try { res.status(200).json({ success: true, data: await authService.login(req.body.email, req.body.password) }); }
    catch (error) { next(error); }
  };
  static me = (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) { next(new DomainError('UNAUTHORIZED', 'Debes iniciar sesión.')); return; }
    res.status(200).json({ success: true, data: req.user });
  };
}
