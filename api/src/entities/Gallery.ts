import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("gallery")
export class Gallery {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 50 })
  section: string;

  @Column({ type: "longtext" }) 
  imageBase64: string;

  @CreateDateColumn()
  createdAt: Date;
}