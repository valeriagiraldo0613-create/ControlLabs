import { Request, Response } from 'express';

export class IncidentController {
  public static createIncident = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'El reporte de novedades todavía no está implementado.'
    });
  };
  public static getIncidents = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'La consulta del historial de novedades todavía no está implementado.'
    });
  };
  public static updateIncident = (req: Request<{ id: string }>, res: Response): void => {
    const { id } = req.params;
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: `La actualización parcial del estado de la novedad ${id} todavía no está implementada.`
    });
  };}
