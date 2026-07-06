import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User, UserRole } from "../entities/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const authController = {
    // Registro de Usuario Nuevo
    register: async (req: Request, res: Response): Promise<void> => {
        try {
            const { username, email, password, age, zone } = req.body;
            const userRepository = AppDataSource.getRepository(User);

            // 1. Verificar si el correo o usuario ya existen
            const existingUser = await userRepository.findOne({ 
                where: [{ email: email }, { username: username }] 
            });
            
            if (existingUser) {
                res.status(400).json({ message: "El usuario o correo ya está en uso." });
                return;
            }

            // 2. Cifrar la contraseña
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            // 3. Crear y guardar el nuevo usuario
            const newUser = userRepository.create({
                username: username,
                email: email,
                password: hashedPassword,
                age: age,
                zone: zone,
                role: UserRole.USER 
            });

            await userRepository.save(newUser);

            res.status(201).json({ message: "Usuario registrado con éxito." });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error interno del servidor." });
        }
    },

    // Inicio de Sesión
    login: async (req: Request, res: Response): Promise<void> => {
        try {
            const { email, password } = req.body;
            const userRepository = AppDataSource.getRepository(User);

            // 1. Buscar al usuario por correo
            const user = await userRepository.findOne({ where: { email } });
            if (!user) {
                res.status(404).json({ message: "Usuario no encontrado." });
                return;
            }

            // 2. Verificar que la contraseña coincida
            const isPasswordValid = await bcrypt.compare(password, user.password!);
            if (!isPasswordValid) {
                res.status(401).json({ message: "Contraseña incorrecta." });
                return;
            }

            // 3. Generar el Token JWT
            const token = jwt.sign(
                { userId: user.id, role: user.role },
                process.env.JWT_SECRET as string,
                { expiresIn: "24h" } // El token expira en 1 día
            );

            // 4. Enviar respuesta (sin exponer la contraseña)
            const { password: _, ...userData } = user;
            res.status(200).json({
                message: "Inicio de sesión exitoso.",
                token,
                user: userData
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error interno del servidor." });
        }
    }
};