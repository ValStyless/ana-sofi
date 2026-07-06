import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from "typeorm";
import { ForumThread } from "./ForumThread";
import { ForumPost } from "./ForumPost";

export enum UserRole {
    USER = "user",   
    ADMIN = "admin"  
}

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ unique: true })
    username: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password?: string; 

    @Column({ type: "int" })
    age: number;

    @Column()
    zone: string; 

    @Column({
        type: "enum",
        enum: UserRole,
        default: UserRole.USER
    })
    role: UserRole;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => ForumThread, (thread: ForumThread) => thread.user)
    threads: ForumThread[];

    @OneToMany(() => ForumPost, (post: ForumPost) => post.user)
    posts: ForumPost[];
}