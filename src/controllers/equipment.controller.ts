import { Request, Response } from 'express';

export class EquipmentController {
  public static createEquipment = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'El registro de equipos todavía no está implementado.'
    });
  };
  public static getEquipment = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'El listado de equipos (filtro opcional ?roomId=) todavía no está implementado.'
    });
  };
  public static updateEquipment = (req: Request<{ id: string }>, res: Response): void => {
    const { id } = req.params;
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: `La actualización parcial del equipo (estado técnico o ubicación) ${id} todavía no está implementada.`
    });
  };}
