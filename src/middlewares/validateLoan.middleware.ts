import { Request, Response, NextFunction } from 'express';
import { ICreateLoanRequestDTO } from '../dtos/loan.dto';

const isUuid = (value: unknown): value is string =>
  typeof value === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

const isCreateLoan = (value: unknown): value is ICreateLoanRequestDTO => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const body = value as Record<string, unknown>;
  return Object.keys(body).every((key) => ['roomId','instructorId','numeroPc'].includes(key)) &&
    isUuid(body.roomId) && isUuid(body.instructorId) &&
    typeof body.numeroPc === 'number' && Number.isInteger(body.numeroPc);
};

export const validateLoanPayload = (req: Request, res: Response, next: NextFunction): void => {
  if (!isCreateLoan(req.body)) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR', error: 'Datos del préstamo inválidos.' });
    return;
  }
  next();
};

export const validateLoanIdParameter = (req: Request<{id:string}>, res: Response, next: NextFunction): void => {
  const id = req.params.id;
  const valid = /^[1-9]\d*$/.test(id) && id.length <= 19 && BigInt(id) <= 9223372036854775807n;
  if (!valid) { res.status(400).json({success:false,code:'VALIDATION_ERROR',error:'El identificador debe ser un BIGINT positivo.'}); return; }
  next();
};

export const validateLoanSearchQuery = (req: Request, res: Response, next: NextFunction): void => {
  const { roomId } = req.query;
  if (roomId !== undefined && !isUuid(roomId)) {
    res.status(400).json({success:false,code:'VALIDATION_ERROR',error:'El filtro roomId debe ser un UUID válido.'});
    return;
  }
  next();
};
