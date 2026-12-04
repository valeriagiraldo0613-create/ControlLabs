import { Request, Response } from 'express';

export class DashboardController {
  public static getSummary = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'El resumen de contadores del panel todavía no está implementado.'
    });
  };}
