import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { CitizenProposal, ProposalStatus } from "../entities/CitizenProposal";
import { AuthRequest } from "../middlewares/authMiddleware";
import { MoreThanOrEqual } from "typeorm";

export const proposalController = {
    // 1. Enviar una propuesta (Público - Nivel 1 y 2)
    create: async (req: Request, res: Response): Promise<void> => {
        try {
            const { fullName, phone, email, message } = req.body;

              // Validación básica de campos (phone es opcional)
              if (!fullName || !email || !message) {
                  res.status(400).json({ message: "Los campos 'fullName', 'email' y 'message' son obligatorios." });
                  return;
              }

              // Normalizar phone: permitir cadena vacía o undefined
              const phoneNormalized = phone && phone.trim() !== '' ? phone : null;

            const proposalRepository = AppDataSource.getRepository(CitizenProposal);
            
            const newProposal = proposalRepository.create({
                fullName,
                phone: phoneNormalized,
                email,
                message,
                status: ProposalStatus.UNREAD // Por defecto llega como no leída
            });

            await proposalRepository.save(newProposal);

            // Retornamos exactamente el mensaje de éxito solicitado en tu propuesta
            res.status(201).json({ 
                message: "✅ ¡Tu propuesta ha sido enviada con éxito! Espera respuesta vía correo electrónico." 
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error interno al enviar la propuesta." });
        }
    },

    // 2. Obtener todas las propuestas con filtros (Solo Admin - Nivel 3)
    getAll: async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            // FIX: Forzamos a que sea un string para evitar errores de TypeScript
            const timeframe = req.query.timeframe as string; 
            const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 0;
            const offset = req.query.offset ? parseInt(req.query.offset as string, 10) : 0;
            const proposalRepository = AppDataSource.getRepository(CitizenProposal);
            const statusQuery = (req.query.status as string) || 'all';
            const q = (req.query.q as string) || '';

            let whereCondition: any = {};
            const now = new Date();

            // Lógica para filtrar por fecha (Día, Semana, Mes)
            if (timeframe === "day") {
                const startOfDay = new Date(now.setHours(0, 0, 0, 0));
                whereCondition.createdAt = MoreThanOrEqual(startOfDay);
            } else if (timeframe === "week") {
                const startOfWeek = new Date(now.setDate(now.getDate() - 7));
                whereCondition.createdAt = MoreThanOrEqual(startOfWeek);
            } else if (timeframe === "month") {
                const startOfMonth = new Date(now.setMonth(now.getMonth() - 1));
                whereCondition.createdAt = MoreThanOrEqual(startOfMonth);
            }

            // Buscamos las propuestas ordenadas de la más reciente a la más antigua
            // Si se enviaron limit/offset, los usamos para paginación
            // Use query builder to support search and flexible filters
            const qb = proposalRepository.createQueryBuilder('p').where('1 = 1');

            // timeframe filters applied to createdAt
            if (whereCondition.createdAt) {
                qb.andWhere('p.createdAt >= :startDate', { startDate: (whereCondition.createdAt as any).value });
            }

            // status filter: 'all' | 'unread' | 'reviewed'
            if (statusQuery === 'unread') {
                qb.andWhere('p.status = :status', { status: ProposalStatus.UNREAD });
            } else if (statusQuery === 'reviewed') {
                qb.andWhere('p.status != :status', { status: ProposalStatus.UNREAD });
            }

            // search across fullName, email, phone, message
            if (q && q.trim() !== '') {
                const term = `%${q.trim()}%`;
                qb.andWhere('(p.fullName LIKE :term OR p.email LIKE :term OR p.phone LIKE :term OR p.message LIKE :term)', { term });
            }

            qb.orderBy('p.createdAt', 'DESC');
            if (limit && limit > 0) qb.take(limit);
            if (offset && offset > 0) qb.skip(offset);

            const [proposals, total] = await qb.getManyAndCount();

            // counts: unread vs reviewed (respecting timeframe and search)
            const baseQb = proposalRepository.createQueryBuilder('p').where('1 = 1');
            if (whereCondition.createdAt) {
                baseQb.andWhere('p.createdAt >= :startDate', { startDate: (whereCondition.createdAt as any).value });
            }
            if (q && q.trim() !== '') {
                const term = `%${q.trim()}%`;
                baseQb.andWhere('(p.fullName LIKE :term OR p.email LIKE :term OR p.phone LIKE :term OR p.message LIKE :term)', { term });
            }
            const unreadCount = await baseQb.clone().andWhere('p.status = :status', { status: ProposalStatus.UNREAD }).getCount();
            const reviewedCount = await baseQb.clone().andWhere('p.status != :status', { status: ProposalStatus.UNREAD }).getCount();

            res.status(200).json({ proposals, total, counts: { unread: unreadCount, reviewed: reviewedCount } });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al obtener las propuestas." });
        }
    },

    // 3. Cambiar estado de la propuesta (Solo Admin - Nivel 3)
    updateStatus: async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            // FIX: Forzamos el id a string para que TypeORM no lance el error "string | string[]"
            const id = req.params.id as string; 
            const { status } = req.body; 

            // Validar que el estado enviado sea un enum válido
            if (!Object.values(ProposalStatus).includes(status)) {
                res.status(400).json({ message: "Estado no válido." });
                return;
            }

            const proposalRepository = AppDataSource.getRepository(CitizenProposal);
            const proposal = await proposalRepository.findOne({ where: { id } });

            if (!proposal) {
                res.status(404).json({ message: "Propuesta no encontrada." });
                return;
            }

            proposal.status = status;
            await proposalRepository.save(proposal);

            res.status(200).json({ 
                message: `Propuesta marcada como ${status} con éxito.`,
                proposal 
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al actualizar el estado de la propuesta." });
        }
    }
,

    // 4. Eliminar una propuesta (Solo Admin - Nivel 3)
    delete: async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const id = req.params.id as string;
            const proposalRepository = AppDataSource.getRepository(CitizenProposal);
            const proposal = await proposalRepository.findOne({ where: { id } });
            if (!proposal) {
                res.status(404).json({ message: "Propuesta no encontrada." });
                return;
            }

            await proposalRepository.remove(proposal);

            res.status(200).json({ message: 'Propuesta eliminada con éxito.', proposal });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al eliminar la propuesta.' });
        }
    }
};