import {
    BeforeInsert,
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from "typeorm"
import { Book } from "src/app/books/entities/book.entity"
import { User } from "src/app/users/entities/user.entity"

export enum StatusLoan
{
    Ativo = "Ativo",
    Devolvido = "Devolvido"
}

@Entity("loans")
export class Loan
{
    @PrimaryGeneratedColumn("uuid")
    id: string

    @ManyToOne(() => Book)
    @JoinColumn({ name: "id_livro" })
    book: Book

    @Column()
    id_livro: string

    @ManyToOne(() => User)
    @JoinColumn({ name: "id_usuario"})
    user: User

    @Column()
    id_usuario: string

    @Column()
    vencimento: Date

    @Column({ type: "enum", enum: StatusLoan, default: StatusLoan.Ativo })
    status: StatusLoan

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date

    @UpdateDateColumn({ type: "timestamp" })
    updatedAt: Date

    @DeleteDateColumn({ type: "timestamp" })
    deletedAt: Date

    @BeforeInsert()
    setVencimento()
    {
        const hoje = new Date()
        hoje.setDate(hoje.getDate() + 7)
        this.vencimento = hoje
    }
}
