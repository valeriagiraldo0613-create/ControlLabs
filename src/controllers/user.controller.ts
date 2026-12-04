
import { Request, Response, NextFunction } from 'express';
import { userService } from '../container';

export class UserController {
  public static getUsers = (_req: Request, res: Response): void => {
    res.status(501).json({
      success: false,
      message: 'El listado de usuarios todavía no está implementado.'
    });
  };

  public static createUser = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await userService.createUser(req.body);

      res.status(201).json({
        success: true,
        message: 'Usuario registrado correctamente.',
        data: user
      });
    } catch (error) {
      next(error);
    }
  };

  public static getUserById = (
    req: Request<{ id: string }>,
    res: Response
  ): void => {
    const { id } = req.params;

    res.status(501).json({
      success: false,
      message: `La consulta del usuario ${id} todavía no está implementada.`
    });
  };

  public static updateUser = (
    req: Request<{ id: string }>,
    res: Response
  ): void => {
    const { id } = req.params;

    res.status(501).json({
      success: false,
      message: `La actualización parcial del usuario (rol, estado o contraseña) ${id} todavía no está implementada.`
    });
  };

  public static deleteUser = (
    req: Request<{ id: string }>,
    res: Response
  ): void => {
    const { id } = req.params;

    res.status(501).json({
      success: false,
      message: `La eliminación lógica del usuario ${id} todavía no está implementada.`
    });
  };
}
