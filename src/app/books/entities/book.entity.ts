import
{ 
    Column, 
    CreateDateColumn, 
    DeleteDateColumn, 
    Entity, 
    PrimaryGeneratedColumn, 
    UpdateDateColumn
} from "typeorm";

export enum CategoryBook
{
    FICCAO = "Ficção",
    ROMANCE = "Romance",
    FANTASIA = "Fantasia",
    SUSPENSE = "Suspense",
    TERROR = "Terror",
    BIOGRAFIA = "Biografia",
    HISTORIA = "História",
    RELIGIAO = "Religião",
    NEGOCIOS = "Negócios",
    TECNOLOGIA = "Tecnologia",
    INFANTIL = "Infantil",
    POESIA = "Poesia"
}

@Entity("books")
export class Book
{
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column()
    titulo: string

    @Column()
    autor: string

    @Column({ type: 'enum', enum: CategoryBook })
    category: CategoryBook

    @Column({ type: 'boolean', nullable: true, default: true })
    available: boolean

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date

    @UpdateDateColumn({ type: "timestamp" })
    updatedAt: Date

    @DeleteDateColumn({ type: "timestamp" })
    deletedAt: Date
}
