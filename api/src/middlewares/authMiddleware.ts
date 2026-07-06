import { Request, Response, NextFunction } from "express";
// Tipo extendido para requests autenticadas
export interface AuthRequest extends Request {
    user?: {
        id?: string;
        role?: string;
        [key: string]: any;
    };
}
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

// 1. REVISAR SI EL USUARIO TIENE SESIÓN INICIADA (TOKEN)
export const verifyToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    // El token llega en los headers como "Bearer eyJhbGci..."
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No autorizado. Token requerido." });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
        // Normalizar payload: algunos tokens usan { userId } y otros { id }
        if (decoded && typeof decoded === 'object') {
            const anyDec: any = decoded;
            (req as any).user = {
                id: anyDec.userId || anyDec.id || undefined,
                role: anyDec.role || undefined,
                ...anyDec
            };
        } else {
            (req as any).user = decoded as any;
        }
        next(); // Le abrimos la puerta para que pase al siguiente guardia o ruta
    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
};

// 2. REVISAR SI EL USUARIO ES UN ADMINISTRADOR DE LA CAMPAÑA
export const isAdmin = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ message: "No autorizado." });

        // Buscamos al usuario en la Base de Datos MariaDB
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOneBy({ id: userId });

        // Si no existe o su rol no es 'admin'
        if (!user || user.role !== "admin") {
            return res.status(403).json({ message: "Acceso Denegado. Solo personal de campaña (Admin)." });
        }

        // Si llega aquí, es Administrador. Le abrimos la puerta final.
        next();
    } catch (error) {
        return res.status(500).json({ message: "Error interno al verificar permisos." });
    }
};