import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

export enum ProposalStatus {
    UNREAD = "unread",
    READ = "read",
    ATTENDED = "attended"
}

@Entity("citizen_proposals")
export class CitizenProposal {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    fullName: string;

    @Column()
    phone: string;

    @Column()
    email: string;

    @Column({ type: "text" })
    message: string;

    @Column({
        type: "enum",
        enum: ProposalStatus,
        default: ProposalStatus.UNREAD
    })
    status: ProposalStatus;

    @CreateDateColumn()
    createdAt: Date;
}