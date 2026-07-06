import React from "react";
import opImg from "../../assets/op.webp";
import imagenImg from "../../assets/imagen.jpg";
import esteImg from "../../assets/este.jpg";

// Exportamos las imágenes
export const IMAGENES_RAYAS = [opImg, imagenImg, esteImg];

// Exportamos los íconos (necesita importar React porque son SVGs / JSX)
export const ICONS_PILARES = [
  <svg key="p" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
  </svg>,
  <svg key="m" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
  </svg>,
  <svg key="v" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
  </svg>
];

// Exportamos los datos
export const PILARES_DATA = [
  {
    title: "Propósito",
    number: "01",
    tag: "OBJETIVO",
    desc: "Construir una comunidad más segura, participativa e incluyente, donde las juventudes tengan voz, las mujeres cuenten con espacios seguros y el bienestar animal sea parte de una sociedad responsable.",
    iconIndex: 0
  },
  {
    title: "Misión",
    number: "02",
    tag: "ACCIÓN",
    desc: "Representar a una nueva generación de liderazgo comprometida con impulsar soluciones reales en seguridad, participación ciudadana, igualdad y protección animal.",
    iconIndex: 1
  },
  {
    title: "Visión",
    number: "03",
    tag: "FUTURO",
    desc: "Transformar Toluca mediante un liderazgo cercano y responsable, construyendo un municipio más seguro, empático y con mejores oportunidades para todas las familias.",
    iconIndex: 2
  },
];