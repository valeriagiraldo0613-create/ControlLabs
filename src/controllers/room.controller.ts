import { Request, Response } from 'express';

export class RoomController {
  public static getRooms = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'El listado de ambientes todavía no está implementado.'
    });
  };
  public static createRoom = (_req: Request, res: Response): void => {
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: 'La creación de ambientes todavía no está implementado.'
    });
  };
  public static updateRoom = (req: Request<{ id: string }>, res: Response): void => {
    const { id } = req.params;
    // TODO: invocar el servicio correspondiente y responder con su resultado.
    res.status(501).json({
      success: false,
      message: `La actualización parcial del ambiente (capacidad o estado) ${id} todavía no está implementada.`
    });
  };}
