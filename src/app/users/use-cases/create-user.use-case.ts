import { ConflictException, Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { CreateUserDto } from "../dto/create-user.dto";
import { User } from "../entities/user.entity";
import * as bcrypt from 'bcrypt'
import axios from "axios";

@Injectable()
export class CreateUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ) {}

    async execute(dto: CreateUserDto): Promise<User>
    {
        try
        {
            const verificaUser = await this.userRepository.findByEmail(dto.email)

            if(verificaUser)
            {
                throw new ConflictException("E-mail já cadastrado.")
            }

            const user = new User()
            user.nome = dto.nome
            user.email = dto.email
            user.curso = dto.curso

            const salt = await bcrypt.genSalt()
            user.password = await bcrypt.hash(dto.password, salt)

            try {
                await axios.post(
                    process.env.MAIL_API_URL || "http://localhost:3001/mail/send",
                    {
                        to: user.email,
                        subject: "Bem-vindo à plataforma!",
                        html: `<h1>Olá, ${user.nome}!</h1><p>Seu cadastro foi concluído com sucesso 🎉</p>`,
                        text: `Olá, ${user.nome}! Seu cadastro foi concluído com sucesso.`
                    }
                );
            } 
            catch (emailError)
            {
                console.error("Erro ao chamar a API de e-mail:", emailError.message);
            }

            return await this.userRepository.create(user)
        }
        catch(error)
        {            
            if(error instanceof ConflictException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao criar usuário")
            }
        }
    }
}