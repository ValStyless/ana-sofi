import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Definimos la estructura exacta que tiene TU token según el Login
interface TokenPayload {
    userId: string;
    role: string;
}

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        // 1. Obtenemos el token del encabezado Authorization
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No autorizado. Faltan credenciales." });
        }

        const token = authHeader.split(" ")[1];

        // 2. Verificamos la firma del token usando tu variable de entorno
        const secretKey = process.env.JWT_SECRET || "secret_key"; // Usa la misma que en tu controlador de auth
        const decoded = jwt.verify(token, secretKey) as TokenPayload; 

        // 3. Verificamos si es ADMIN
        if (decoded.role !== "admin") {
            return res.status(403).json({ message: "Acceso denegado. Se requieren permisos de administrador." });
        }

        // Si todo está bien, pasamos a la ruta final
        next();

    } catch (error) {
        console.error("Error validando token:", error);
        return res.status(401).json({ message: "Sesión inválida o expirada." });
    }
};