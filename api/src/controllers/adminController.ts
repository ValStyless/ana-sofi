import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";
import { ForumThread } from "../entities/ForumThread";
import { ForumPost } from "../entities/ForumPost";
import { SurveyResponse, SurveyChannel } from "../entities/SurveyResponse";
import fs from 'fs';
import path from 'path';

const userRepository = AppDataSource.getRepository(User);
const threadRepository = AppDataSource.getRepository(ForumThread);
const postRepository = AppDataSource.getRepository(ForumPost);

export const adminController = {
    // Ver estadísticas principales del panel
    getDashboardStats: async (req: Request, res: Response) => {
        try {
            const totalUsers = await userRepository.count();
            const totalThreads = await threadRepository.count();
            const totalPosts = await postRepository.count();

            const surveyRepository = AppDataSource.getRepository(SurveyResponse);
            const allVotes = await surveyRepository.find();

            const survey = {
                facebook: allVotes.filter(v => v.channel === SurveyChannel.FACEBOOK).length,
                instagram: allVotes.filter(v => v.channel === SurveyChannel.INSTAGRAM).length,
                tiktok: allVotes.filter(v => v.channel === SurveyChannel.TIKTOK).length,
                propaganda: allVotes.filter(v => v.channel === SurveyChannel.PROPAGANDA).length
            };

            // Contar usuarios por zona (agrupar por user.zone)
            const zoneCountsRaw = await userRepository.createQueryBuilder('user')
                .select('user.zone', 'zone')
                .addSelect('COUNT(user.id)', 'count')
                .groupBy('user.zone')
                .getRawMany();

            const zoneCounts: Record<string, number> = {};
            zoneCountsRaw.forEach((r: any) => { zoneCounts[String(r.zone || 'Otra')] = parseInt(String(r.count || 0), 10); });

            // Agregación por rangos de edad (18-29, 30-59, 60+)
            const ageAgg = await userRepository.createQueryBuilder('user')
                .select(`SUM(CASE WHEN user.age BETWEEN 18 AND 29 THEN 1 ELSE 0 END)`, 'jovenes')
                .addSelect(`SUM(CASE WHEN user.age BETWEEN 30 AND 59 THEN 1 ELSE 0 END)`, 'adultos')
                .addSelect(`SUM(CASE WHEN user.age >= 60 THEN 1 ELSE 0 END)`, 'ancianos')
                .getRawOne();

            const ageDistribution = {
                jovenes: parseInt(String(ageAgg.jovenes || 0), 10),
                adultos: parseInt(String(ageAgg.adultos || 0), 10),
                ancianos: parseInt(String(ageAgg.ancianos || 0), 10),
            };

            return res.status(200).json({
                totalUsers,
                totalThreads,
                totalPosts,
                activeCampaigns: 1, // Dato de ejemplo
                survey,
                zones: zoneCounts,
                ageDistribution
            });
        } catch (error) {
            return res.status(500).json({ message: "Error al cargar estadísticas." });
        }
    },

    // Obtener la lista completa de ciudadanos registrados
    getUsers: async (req: Request, res: Response) => {
        try {
            // Soportar paginación: ?limit=10&offset=0
            const limit = Math.max(1, Math.min(100, parseInt(String(req.query.limit || '10'))));
            const offset = Math.max(0, parseInt(String(req.query.offset || '0')));

            // Filtros de búsqueda
            const q = String(req.query.q || '').trim();
            const field = String(req.query.field || '').trim(); // username|email|role|createdAt
            const onlyAdmin = String(req.query.onlyAdmin || 'false') === 'true';
            const dateRange = String(req.query.dateRange || 'all'); // today|week|month|all

            const qb = userRepository.createQueryBuilder('user')
                .select(['user.id', 'user.username', 'user.email', 'user.role', 'user.createdAt', 'user.age', 'user.zone'])
                .orderBy('user.createdAt', 'DESC')
                .take(limit)
                .skip(offset);

            if (onlyAdmin) {
                qb.andWhere('user.role = :admin', { admin: 'admin' });
            }

            if (q) {
                if (field === 'username') {
                    qb.andWhere('user.username LIKE :q', { q: `%${q}%` });
                } else if (field === 'email') {
                    qb.andWhere('user.email LIKE :q', { q: `%${q}%` });
                } else if (field === 'role') {
                    qb.andWhere('user.role = :qExact', { qExact: q });
                } else if (field === 'createdAt') {
                    // intentar parsear fecha YYYY-MM-DD
                    const d = new Date(q);
                    if (!isNaN(d.getTime())) {
                        const start = new Date(d);
                        start.setHours(0,0,0,0);
                        const end = new Date(d);
                        end.setHours(23,59,59,999);
                        qb.andWhere('user.createdAt BETWEEN :start AND :end', { start: start.toISOString(), end: end.toISOString() });
                    }
                } else {
                    // búsqueda general contra username y email
                    qb.andWhere('(user.username LIKE :q OR user.email LIKE :q)', { q: `%${q}%` });
                }
            }

            if (dateRange && dateRange !== 'all') {
                const now = new Date();
                let start: Date | null = null;
                if (dateRange === 'today') {
                    start = new Date(now);
                    start.setHours(0,0,0,0);
                } else if (dateRange === 'week') {
                    start = new Date(now);
                    start.setDate(now.getDate() - 7);
                    start.setHours(0,0,0,0);
                } else if (dateRange === 'month') {
                    start = new Date(now);
                    start.setMonth(now.getMonth() - 1);
                    start.setHours(0,0,0,0);
                }
                if (start) {
                    qb.andWhere('user.createdAt >= :start', { start: start.toISOString() });
                }
            }

            // Filtrado por rango de edad opcional: ?ageRange=jovenes|adultos|ancianos
            const ageRange = String(req.query.ageRange || '').trim().toLowerCase();
            if (ageRange) {
                if (ageRange === 'jovenes') {
                    qb.andWhere('user.age BETWEEN :a AND :b', { a: 18, b: 29 });
                } else if (ageRange === 'adultos') {
                    qb.andWhere('user.age BETWEEN :a AND :b', { a: 30, b: 59 });
                } else if (ageRange === 'ancianos') {
                    qb.andWhere('user.age >= :a', { a: 60 });
                }
            }

            const [users, total] = await qb.getManyAndCount();

            return res.status(200).json({ users, total });
        } catch (error) {
            console.error('adminController.getUsers error', error);
            return res.status(500).json({ message: "Error al cargar usuarios." });
        }
    }
,

    // Actualizar usuario por id (username, email, role)
    updateUser: async (req: Request, res: Response) => {
        try {
            const id = String(req.params.id || '');
            if (!id) return res.status(400).json({ message: 'Id de usuario requerido.' });
            const repo = userRepository;
            const user = await repo.findOneBy({ id });
            if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

            const { username, email, role } = req.body as Partial<User> as any;
            if (username !== undefined) user.username = String(username);
            if (email !== undefined) user.email = String(email);
            if (role !== undefined) {
                // Normalizar rol a UserRole
                const normalized = String(role).toLowerCase();
                user.role = normalized === 'admin' ? ("admin" as any) : ("user" as any);
            }

            await repo.save(user);
            // devolver sólo campos seguros
            const safe = { id: user.id, username: user.username, email: user.email, role: user.role, createdAt: user.createdAt };
            return res.status(200).json(safe);
        } catch (error) {
            console.error('adminController.updateUser error', error);
            return res.status(500).json({ message: 'Error actualizando usuario.' });
        }
    },

    // Eliminar usuario por id
    deleteUser: async (req: Request, res: Response) => {
        try {
            const id = String(req.params.id || '');
            if (!id) return res.status(400).json({ message: 'Id de usuario requerido.' });
            const repo = userRepository;
            const user = await repo.findOneBy({ id });
            if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

            await repo.remove(user);
            return res.status(200).json({ message: 'Usuario eliminado.' });
        } catch (error) {
            console.error('adminController.deleteUser error', error);
            return res.status(500).json({ message: 'Error eliminando usuario.' });
        }
    }
    ,

    // Subir imagen vía JSON con base64: { target, filename, data }
    uploadMedia: async (req: Request, res: Response) => {
        try {
            const { target = 'misc', filename, data } = req.body as any;
            if (!filename || !data) return res.status(400).json({ message: 'filename and data required' });

            // normalizar target
            const safeTarget = String(target).replace(/[^a-z0-9\-]/gi, '').toLowerCase() || 'misc';
            const uploadsDir = path.join(__dirname, '..', '..', 'public', 'uploads', safeTarget);
            await fs.promises.mkdir(uploadsDir, { recursive: true });

            // data puede venir como dataURL o base64 puro
            let base64 = String(data);
            const match = base64.match(/^data:.*;base64,(.*)$/);
            if (match) base64 = match[1];

            const buf = Buffer.from(base64, 'base64');
            const safeName = Date.now() + '-' + Math.round(Math.random()*1e6) + path.extname(filename || '.png');
            const outPath = path.join(uploadsDir, safeName);
            await fs.promises.writeFile(outPath, buf);

            const url = `/uploads/${safeTarget}/${safeName}`;
            return res.status(200).json({ url });
        } catch (error) {
            console.error('adminController.uploadMedia error', error);
            return res.status(500).json({ message: 'Error subiendo media' });
        }
    }
};