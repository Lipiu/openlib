import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity('book')
export class Book {
    @PrimaryColumn()
    isbn: string;

    @Column()
    title: string;

    @Column()
    author: string;

    @Column({ type: 'date' })
    release_date: Date;
}