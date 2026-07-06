import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

export enum SurveyChannel {
    FACEBOOK = "facebook",
    INSTAGRAM = "instagram",
    TIKTOK = "tiktok",
    PROPAGANDA = "propaganda"
}

@Entity("survey_responses")
export class SurveyResponse {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({
        type: "enum",
        enum: SurveyChannel
    })
    channel: SurveyChannel;

    @CreateDateColumn()
    createdAt: Date;
}
