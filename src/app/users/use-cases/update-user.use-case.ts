import { ConflictException, Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { UpdateUserDto } from "../dto/update-user.dto";
import * as bcrypt from 'bcrypt'
import { User } from "../entities/user.entity";

@Injectable()
export class UpdateUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ) {}

    async execute(id: string, dto: UpdateUserDto): Promise<User>
    {
        try
        {
            const user = await this.userRepository.findById(id)
            if(!user)
            {
                throw new NotFoundException("Usuário não encontrado.")
            }

            if(dto.nome) user.nome = dto.nome

            if(dto.email)
            {
                const verificaUser = await this.userRepository.findByEmail(dto.email)
                if(verificaUser && verificaUser.id !== user.id)
                {
                    throw new ConflictException("E-mail já cadastrado por outro usuário")
                }
                user.email = dto.email
            }

            if(dto.password)
            {
                const salt = await bcrypt.genSalt()
                user.password = await bcrypt.hash(dto.password, salt)
            }

            return await this.userRepository.update(user)
        }
        catch(error)
        {
            if(error instanceof NotFoundException || error instanceof ConflictException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao atualizar usuário.")
            }
        }
    }
}