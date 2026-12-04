import { NextFunction, Request, Response } from 'express';
import { loanService } from '../container';
import { DomainError } from '../errors/domain.error';
import { ICreateLoanRequestDTO } from '../dtos/loan.dto';

export class LoanController {
  static createLoan = async (req: Request<Record<string,string>, unknown, ICreateLoanRequestDTO>,
    res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new DomainError('UNAUTHORIZED', 'Debes iniciar sesión.');
      const loan = await loanService.createLoan({ ...req.body, guardaId: req.user.id });
      res.status(201).json({ success: true, data: loan });
    } catch (error) { next(error); }
  };

  static getLoansByFilter = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new DomainError('UNAUTHORIZED', 'Debes iniciar sesión.');
      const roomId = typeof req.query.roomId === 'string' ? req.query.roomId : undefined;
      const scope = req.user.rol === 'GUARDA' ? { guardaId: req.user.id } :
        req.user.rol === 'INSTRUCTOR' ? { instructorId: req.user.id } : {};
      const loans = await loanService.getLoans({ roomId, ...scope });
      res.status(200).json({ success: true, data: loans });
    } catch (error) { next(error); }
  };

  static getLoanById = async (req: Request<{id:string}>, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new DomainError('UNAUTHORIZED', 'Debes iniciar sesión.');
      const scope = req.user.rol === 'GUARDA' ? { guardaId: req.user.id } :
        req.user.rol === 'INSTRUCTOR' ? { instructorId: req.user.id } : {};
      const loan = await loanService.getLoanDetail(req.params.id, scope);
      res.status(200).json({ success: true, data: loan });
    } catch (error) { next(error); }
  };

  static acceptLoanInventory = async (req: Request<{id:string}>, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) throw new DomainError('UNAUTHORIZED', 'Debes iniciar sesión.');
      const loan = await loanService.acceptLoan(req.params.id, req.user.id);
      res.status(200).json({ success: true, data: loan });
    } catch (error) { next(error); }
  };
}
