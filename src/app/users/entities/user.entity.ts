import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum CursoUser {
    ADS = "Análise e Desenvolvimento de Sistemas",
    ENG = "Engenharia Civil",
    LOG = "Logística",
    RH  = "Recursos Humanos",
    ADM = "Administração",
    DIR = "Direito",
    MED = "Medicina",
    NUT = "Nutrição",
    EDU = "Educação Física",
    PED = "Pedagogia",
    PSI = "Psicologia",
    ECO = "Economia",
}

export enum StatusUser
{
    Ativo = "Ativo",
    Inativo = "Inativo",
    Bloqueado = "Bloqueado",
}

export enum RoleUser
{
    Admin = "Administrador",
    Professor = "Professor",
    Coordenador = "Coordenador",
    Aluno = "Aluno", 
}

@Entity("users")
export class User
{
    @PrimaryGeneratedColumn("uuid")
    id:string

    @Column()
    nome: string

    @Column({ unique: true})
    email: string

    @Column()
    password: string

    @Column({ type: 'enum', enum: CursoUser })
    curso: CursoUser

    @Column({ type: 'enum', enum: StatusUser, default: StatusUser.Ativo })
    status: StatusUser

    @Column({ type: 'enum', enum: RoleUser, default: RoleUser.Aluno})
    role: RoleUser

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date

    @UpdateDateColumn({ type: "timestamp" })
    updatedAt: Date

    @DeleteDateColumn({ type: "timestamp" })
    deletedAt: Date
}