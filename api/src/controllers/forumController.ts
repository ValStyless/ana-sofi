import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { ForumThread } from "../entities/ForumThread";
import { ForumPost } from "../entities/ForumPost";
import { User } from "../entities/User";

const threadRepository = AppDataSource.getRepository(ForumThread);
const postRepository = AppDataSource.getRepository(ForumPost);
const userRepository = AppDataSource.getRepository(User);

export const forumController = {
    // 1. OBTENER TODOS LOS HILOS
    getThreads: async (req: Request, res: Response) => {
        try {
            const threads = await threadRepository.find({
                relations: ["user", "posts"],
                order: { createdAt: "DESC" },
                select: {
                    user: { id: true, username: true, role: true }
                }
            }) as (ForumThread & { posts?: ForumPost[] })[];

            const threadsWithCount = threads.map(thread => ({
                ...thread,
                replyCount: (thread.posts ?? []).length,
                posts: undefined
            }));

            return res.status(200).json(threadsWithCount);
        } catch (error) {
            return res.status(500).json({ message: "Error interno del servidor" });
        }
    },

    // 2. CREAR UN NUEVO HILO (Tema) CON IMÁGENES
    createThread: async (req: Request, res: Response) => {
        try {
            console.log('createThread: incoming body keys=', Object.keys(req.body));
            try { console.log('createThread: approximate payload bytes=', JSON.stringify(req.body).length); } catch(e) {}
            if (req.body.images) console.log('createThread: images count candidate=', Array.isArray(req.body.images) ? req.body.images.length : 'not-array');
            // Recibimos el arreglo de imágenes
            const { title, content, userId, images } = req.body;
            if (!title || !content || !userId) return res.status(400).json({ message: "Faltan datos." });

            const user = await userRepository.findOneBy({ id: userId });
            if (!user) return res.status(404).json({ message: "Usuario no encontrado." });

            // Validación servidor-side de imágenes
            const MAX_IMAGES = 3;
            const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
            const MAX_TOTAL_BYTES = 15 * 1024 * 1024; // 15MB combinado

            let validatedImages: string[] = [];
            if (images && Array.isArray(images)) {
                if (images.length > MAX_IMAGES) {
                    return res.status(400).json({ message: `Máximo ${MAX_IMAGES} imágenes permitidas.` });
                }

                // Helpers
                const getBase64Size = (dataUrl: string) => {
                    const parts = dataUrl.split(',');
                    if (parts.length < 2) return 0;
                    const b64 = parts[1];
                    const padding = (b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0);
                    return Math.ceil((b64.length * 3) / 4) - padding;
                };

                const isImageDataUrl = (s: string) => /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(s);

                let totalBytes = 0;
                for (const img of images) {
                    if (typeof img !== 'string' || !isImageDataUrl(img)) {
                        return res.status(400).json({ message: 'Formato de imagen inválido. Se esperan Data URLs de imágenes.' });
                    }
                    const size = getBase64Size(img);
                    if (size === 0) return res.status(400).json({ message: 'Imagen inválida o corrupta.' });
                    if (size > MAX_IMAGE_BYTES) return res.status(400).json({ message: `Cada imagen debe ser menor a ${MAX_IMAGE_BYTES} bytes (5MB).` });
                    totalBytes += size;
                }
                if (totalBytes > MAX_TOTAL_BYTES) return res.status(400).json({ message: `Tamaño total de imágenes excede ${MAX_TOTAL_BYTES} bytes.` });

                validatedImages = images as string[];
            }

            const newThread = threadRepository.create({ 
                title, 
                content, 
                user, 
                images: validatedImages 
            });
            await threadRepository.save(newThread);

            return res.status(201).json({
                ...newThread,
                replyCount: 0,
                user: { id: user.id, username: user.username, role: user.role }
            });
        } catch (error) {
            console.error('createThread error:', error);
            return res.status(500).json({ message: "Error al crear el hilo." });
        }
    },

    // 3. OBTENER UN HILO ESPECÍFICO CON SUS RESPUESTAS
    getThreadById: async (req: Request, res: Response) => {
        try {
            const id = req.params.id as string;
            const thread = await threadRepository.findOne({
                where: { id },
                relations: ["user", "posts", "posts.user"],
                order: { posts: { createdAt: "ASC" } },
                select: {
                    user: { id: true, username: true, role: true },
                    posts: {
                        id: true, content: true, createdAt: true, images: true, // Aseguramos traer las imágenes
                        user: { id: true, username: true, role: true }
                    }
                }
            });

            if (!thread) return res.status(404).json({ message: "Hilo no encontrado" });
            return res.status(200).json(thread);
        } catch (error) {
            return res.status(500).json({ message: "Error interno del servidor" });
        }
    },

    // 4. RESPONDER A UN HILO (Post) CON IMÁGENES
    createPost: async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const { content, userId, images } = req.body;
            const threadId = id as string;

            const user = await userRepository.findOneBy({ id: userId });
            const thread = await threadRepository.findOneBy({ id: threadId });

            if (!user || !thread) return res.status(404).json({ message: "Usuario o hilo no encontrado." });

            // Validación servidor-side de imágenes
            const MAX_IMAGES = 3;
            const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
            const MAX_TOTAL_BYTES = 15 * 1024 * 1024; // 15MB combinado

            let validatedImages: string[] = [];
            if (images && Array.isArray(images)) {
                if (images.length > MAX_IMAGES) {
                    return res.status(400).json({ message: `Máximo ${MAX_IMAGES} imágenes permitidas.` });
                }

                const getBase64Size = (dataUrl: string) => {
                    const parts = dataUrl.split(',');
                    if (parts.length < 2) return 0;
                    const b64 = parts[1];
                    const padding = (b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0);
                    return Math.ceil((b64.length * 3) / 4) - padding;
                };

                const isImageDataUrl = (s: string) => /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(s);

                let totalBytes = 0;
                for (const img of images) {
                    if (typeof img !== 'string' || !isImageDataUrl(img)) {
                        return res.status(400).json({ message: 'Formato de imagen inválido. Se esperan Data URLs de imágenes.' });
                    }
                    const size = getBase64Size(img);
                    if (size === 0) return res.status(400).json({ message: 'Imagen inválida o corrupta.' });
                    if (size > MAX_IMAGE_BYTES) return res.status(400).json({ message: `Cada imagen debe ser menor a ${MAX_IMAGE_BYTES} bytes (5MB).` });
                    totalBytes += size;
                }
                if (totalBytes > MAX_TOTAL_BYTES) return res.status(400).json({ message: `Tamaño total de imágenes excede ${MAX_TOTAL_BYTES} bytes.` });

                validatedImages = images as string[];
            }

            const newPost = postRepository.create({ 
                content, 
                user, 
                thread, 
                images: validatedImages 
            });
            await postRepository.save(newPost);

            const replyCount = await postRepository.count({ where: { thread: { id: threadId } } });

            return res.status(201).json({
                id: newPost.id,
                content: newPost.content,
                images: newPost.images,
                createdAt: newPost.createdAt,
                user: { id: user.id, username: user.username, role: user.role },
                threadId,
                replyCount
            });
        } catch (error) {
            console.error('createPost error:', error);
            return res.status(500).json({ message: "Error al responder." });
        }
    },

    // 5. ACTUALIZAR UN COMENTARIO PROPIO (PUT)
    updatePost: async (req: Request, res: Response) => {
        try {
            const id = req.params.id as string;
            const { content } = req.body;

            if (!content || !content.trim()) {
                return res.status(400).json({ message: "El contenido no puede estar vacío." });
            }

            const post = await postRepository.findOneBy({ id });
            if (!post) {
                return res.status(404).json({ message: "El comentario no existe." });
            }

            post.content = content;
            await postRepository.save(post);

            return res.status(200).json(post);
        } catch (error) {
            console.error("Error al actualizar comentario:", error);
            return res.status(500).json({ message: "Error interno al editar el comentario." });
        }
    },

    // 6. ELIMINAR UN COMENTARIO PROPIO (DELETE)
    deletePost: async (req: Request, res: Response) => {
        try {
            const id = req.params.id as string;

            const post = await postRepository.findOne({ where: { id }, relations: ["thread"] });
            if (!post) {
                return res.status(404).json({ message: "El comentario no existe o ya fue eliminado." });
            }

            const threadId = post.thread?.id;

            await postRepository.remove(post);

            const replyCount = threadId ? await postRepository.count({ where: { thread: { id: threadId } } }) : 0;

            return res.status(200).json({ message: "Comentario eliminado con éxito de la base de datos.", threadId, replyCount });
        } catch (error) {
            console.error("Error al eliminar comentario:", error);
            return res.status(500).json({ message: "Error interno al borrar el comentario." });
        }
    }
,

    // 7. ELIMINAR UN HILO (DELETE) - Permite al autor o a un admin borrar el hilo
    deleteThread: async (req: Request, res: Response) => {
        try {
            const id = req.params.id as string;

            const thread = await threadRepository.findOne({ where: { id }, relations: ["user"] });
            if (!thread) return res.status(404).json({ message: "Hilo no encontrado o ya fue eliminado." });

            // Obtener userId desde token (middleware `verifyToken` debe poblar req.user)
            const requesterId = (req as any).user?.id as string | undefined;
            if (!requesterId) return res.status(401).json({ message: "No autorizado." });

            // Si no es el autor, comprobar si es admin
            if (thread.user.id !== requesterId) {
                const requester = await userRepository.findOneBy({ id: requesterId });
                if (!requester || requester.role !== 'admin') {
                    return res.status(403).json({ message: "Acceso denegado. Solo el autor o un administrador pueden borrar este hilo." });
                }
            }

            // Borrar el hilo (con onDelete CASCADE en la BD eliminará los posts relacionados)
            await threadRepository.remove(thread);

            return res.status(200).json({ message: "Hilo eliminado con éxito." });
        } catch (error) {
            console.error('deleteThread error:', error);
            return res.status(500).json({ message: "Error interno al borrar el hilo." });
        }
    }
    ,

    // 8. ACTUALIZAR UN HILO (PUT) - Permite al autor o admin editar título, contenido e imágenes
    updateThread: async (req: Request, res: Response) => {
        try {
            const id = req.params.id as string;
            const { title, content, images } = req.body;

            if (!title || !content) return res.status(400).json({ message: 'Faltan datos: title y content son requeridos.' });

            const thread = await threadRepository.findOne({ where: { id }, relations: ['user'] });
            if (!thread) return res.status(404).json({ message: 'Hilo no encontrado.' });

            const requesterId = (req as any).user?.id as string | undefined;
            if (!requesterId) return res.status(401).json({ message: 'No autorizado.' });

            if (thread.user.id !== requesterId) {
                const requester = await userRepository.findOneBy({ id: requesterId });
                if (!requester || requester.role !== 'admin') {
                    return res.status(403).json({ message: 'Acceso denegado. Solo el autor o un administrador pueden editar este hilo.' });
                }
            }

            // Validación de imágenes (mismo que createThread)
            const MAX_IMAGES = 3;
            const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
            const MAX_TOTAL_BYTES = 15 * 1024 * 1024; // 15MB combinado

            let validatedImages: string[] = [];
            if (images && Array.isArray(images)) {
                if (images.length > MAX_IMAGES) {
                    return res.status(400).json({ message: `Máximo ${MAX_IMAGES} imágenes permitidas.` });
                }

                const getBase64Size = (dataUrl: string) => {
                    const parts = dataUrl.split(',');
                    if (parts.length < 2) return 0;
                    const b64 = parts[1];
                    const padding = (b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0);
                    return Math.ceil((b64.length * 3) / 4) - padding;
                };

                const isImageDataUrl = (s: string) => /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(s);

                let totalBytes = 0;
                for (const img of images) {
                    if (typeof img !== 'string' || !isImageDataUrl(img)) {
                        return res.status(400).json({ message: 'Formato de imagen inválido. Se esperan Data URLs de imágenes.' });
                    }
                    const size = getBase64Size(img);
                    if (size === 0) return res.status(400).json({ message: 'Imagen inválida o corrupta.' });
                    if (size > MAX_IMAGE_BYTES) return res.status(400).json({ message: `Cada imagen debe ser menor a ${MAX_IMAGE_BYTES} bytes (5MB).` });
                    totalBytes += size;
                }
                if (totalBytes > MAX_TOTAL_BYTES) return res.status(400).json({ message: `Tamaño total de imágenes excede ${MAX_TOTAL_BYTES} bytes.` });

                validatedImages = images as string[];
            }

            thread.title = title;
            thread.content = content;
            thread.images = validatedImages;

            await threadRepository.save(thread);

            return res.status(200).json({
                id: thread.id,
                title: thread.title,
                content: thread.content,
                images: thread.images,
                createdAt: thread.createdAt,
                user: { id: thread.user.id, username: thread.user.username, role: thread.user.role }
            });
        } catch (error) {
            console.error('updateThread error:', error);
            return res.status(500).json({ message: 'Error interno al actualizar el hilo.' });
        }
    }
};