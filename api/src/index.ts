import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import * as dotenv from "dotenv";
import authRoutes from "./routes/authRoutes"; 
import proposalRoutes from "./routes/proposalRoutes"; 
import forumRoutes from "./routes/forumRoutes"; 
import miscRoutes from "./routes/miscRoutes";
import adminRoutes from "./routes/adminRoutes";
import userRoutes from "./routes/userRoutes";
import galleryRoutes from "./routes/gallery.router"; 

dotenv.config();

const app = express();
// IONOS maneja sus propios puertos internamente en producción; process.env.PORT es vital aquí
const PORT = process.env.PORT || 3000;

// Middlewares globales con soporte masivo para Base64
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors()); 

// Rutas de la API
app.use("/api/auth", authRoutes); 
app.use("/api/proposals", proposalRoutes); 
app.use("/api/forum", forumRoutes); 
app.use("/api/misc", miscRoutes);
app.use("/api/admin", adminRoutes); 
app.use("/api/users", userRoutes);
app.use("/api/gallery", galleryRoutes);

// Ruta de prueba (Health Check)
app.get("/", (req, res) => {
    res.json({
        message: "API de Ana Sofia",
        version: "1.0",
        status: "online"
    });
});

// Inicialización de la Base de Datos y el Servidor
AppDataSource.initialize()
    .then(() => {
        console.log("Conexión a la base de datos MariaDB establecida con éxito.");
        
        app.listen(PORT, () => {
            console.log(`Servidor Express corriendo con éxito en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Error durante la conexión a la base de datos:", error);
    });