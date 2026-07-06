import valor1 from "../../assets/valor1.png";
import valor2 from "../../assets/valor2.png";
import valor3 from "../../assets/valor3.png";
import valor4 from "../../assets/valor4.png";
import valor5 from "../../assets/valor5.png";
import valor6 from "../../assets/valor6.png";

export interface ValorType {
  id: number;
  title: string;
  img: string;
  label: string;
}

export const VALORES_LIST: ValorType[] = [
  { id: 1, title: "Audacia Sin Miedo", img: valor1, label: "01" },
  { id: 2, title: "Justicia Humana", img: valor2, label: "02" },
  { id: 3, title: "Fuerza Colectiva", img: valor3, label: "03" },
  { id: 4, title: "Compromiso Real", img: valor4, label: "04" },
  { id: 5, title: "Transparencia Total", img: valor5, label: "05" },
  { id: 6, title: "Cercanía y Escucha", img: valor6, label: "06" },
];