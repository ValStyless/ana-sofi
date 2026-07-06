//import "reflect-metadata";
//import { DataSource } from "typeorm";
//import * as dotenv from "dotenv";

//dotenv.config();

//const isProduction = __dirname.includes("dist") || __dirname.includes("build");

//export const AppDataSource = new DataSource({
    //type: "mariadb",
    //host: process.env.DB_HOST || "db5020735837.hosting-data.io",
    //port: parseInt(process.env.DB_PORT || "3306"), // Se queda 3306 para MariaDB
    //username: process.env.DB_USER || "dbu3733008",
    //password: process.env.DB_PASSWORD || "AnaSofi2026@123Mx#ui", 
    //database: process.env.DB_NAME || "dbs15806618", 
    
    //synchronize: !isProduction, 
    //logging: false,
    
    //entities: [
        //isProduction 
            //? __dirname + "/entities/*.js" 
            //: __dirname + "/entities/*.ts"
    //],
    //subscribers: [],
    //migrations: [],
//});
import "reflect-metadata";
import { DataSource } from "typeorm";
import * as dotenv from "dotenv";

dotenv.config();

// Detectamos si estamos en producción usando la variable de entorno estándar o la ruta compilada
const isProduction = process.env.NODE_ENV === "production" || __dirname.includes("dist") || __dirname.includes("build");

export const AppDataSource = new DataSource({
    type: "mariadb",
    // Quitamos las credenciales expuestas, ahora solo lee del .env de forma segura
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "3306"),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD, 
    database: process.env.DB_NAME, 
    
    // NUNCA sincronizar en producción para no perder datos accidentalmente
    synchronize: !isProduction, 
    logging: false,
    
    entities: [
        isProduction 
            ? __dirname + "/entities/*.js" 
            : __dirname + "/entities/*.ts"
    ],
    subscribers: [],
    migrations: [],
});