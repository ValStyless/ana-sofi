import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";
import { ForumThread } from "./ForumThread";

@Entity("forum_posts")
export class ForumPost {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "text" })
    content: string; 

    @Column({ type: 'longtext', nullable: true, transformer: {
        to: (value: string[] | null) => value ? JSON.stringify(value) : null,
        from: (value: string | null) => value ? JSON.parse(value) : []
    } })
    images: string[];

    @ManyToOne(() => User, (user) => user.posts, { onDelete: "CASCADE" })
    @JoinColumn({ name: "userId" })
    user: User;

    @ManyToOne(() => ForumThread, (thread: ForumThread) => thread.posts, { onDelete: "CASCADE" })
    @JoinColumn({ name: "threadId" })
    thread: ForumThread;

    @CreateDateColumn()
    createdAt: Date;
}