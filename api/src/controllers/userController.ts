import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import { AuthRequest } from "../middlewares/authMiddleware";

const userRepository = AppDataSource.getRepository(User);

export const userController = {
    // Actualiza datos del propio usuario (username, email)
    updateSelf: async (req: AuthRequest, res: Response) => {
        try {
            const id = String(req.params.id || '');
            const requesterId = req.user?.id;
            if (!requesterId) return res.status(401).json({ message: 'No autorizado.' });

            // Sólo se permite actualizar si es el propio usuario o un admin
            if (requesterId !== id && req.user?.role !== 'admin') {
                return res.status(403).json({ message: 'Acceso denegado.' });
            }

            const user = await userRepository.findOneBy({ id });
            if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

            const { username, email, zone, age } = req.body as any;
            if (username !== undefined) user.username = String(username);
            if (email !== undefined) user.email = String(email);
            if (zone !== undefined) user.zone = String(zone ?? '');
            if (age !== undefined) {
                const n = Number(age);
                if (isNaN(n) || n < 18) {
                    return res.status(400).json({ message: 'La edad mínima permitida es 18 años.' });
                }
                user.age = n;
            }

            // Nota: el cambio de contraseña no está permitido desde este endpoint.

            await userRepository.save(user);

            const safe = { id: user.id, username: user.username, email: user.email, role: user.role, createdAt: user.createdAt, zone: user.zone, age: user.age };
            return res.status(200).json(safe);
        } catch (error) {
            console.error('userController.updateSelf error', error);
            return res.status(500).json({ message: 'Error actualizando usuario.' });
        }
    },

    // Eliminar propia cuenta (o admin)
    deleteSelf: async (req: AuthRequest, res: Response) => {
        try {
            const id = String(req.params.id || '');
            const requesterId = req.user?.id;
            if (!requesterId) return res.status(401).json({ message: 'No autorizado.' });

            if (requesterId !== id && req.user?.role !== 'admin') {
                return res.status(403).json({ message: 'Acceso denegado.' });
            }

            const user = await userRepository.findOneBy({ id });
            if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

            await userRepository.remove(user);
            return res.status(200).json({ message: 'Usuario eliminado.' });
        } catch (error) {
            console.error('userController.deleteSelf error', error);
            return res.status(500).json({ message: 'Error eliminando usuario.' });
        }
    }
};
