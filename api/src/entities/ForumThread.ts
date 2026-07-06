import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { User } from "./User";
import { ForumPost } from "./ForumPost";

@Entity("forum_threads")
export class ForumThread {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    title: string;

    @Column({ type: "text" })
    content: string;

    @Column({ type: 'longtext', nullable: true, transformer: {
        to: (value: string[] | null) => value ? JSON.stringify(value) : null,
        from: (value: string | null) => value ? JSON.parse(value) : []
    } })
    images: string[];

    @ManyToOne(() => User, (user) => user.threads, { onDelete: "CASCADE" })
    @JoinColumn({ name: "userId" })
    user: User;

    @OneToMany(() => ForumPost, (post: ForumPost) => post.thread)
    posts: ForumPost[];

    @CreateDateColumn()
    createdAt: Date;
}