import { ConflictException, Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import type { IUserRepository } from "../repository/user.repository";
import { UpdateCursoUserDto } from "../dto/update-curso-user.dto";
import { User } from "../entities/user.entity";

@Injectable()
export class UpdateCursoUserUseCase
{
    constructor(
        @Inject("IUserRepository")
        private userRepository: IUserRepository
    ){}

    async execute(id: string, dto: UpdateCursoUserDto): Promise<User>
    {
        try
        {
            const user = await this.userRepository.findById(id)
            if(!user)
            {
                throw new NotFoundException("Usuário não encontrado.")   
            }

            if(user.curso == dto.curso)
            {
                throw new ConflictException("Não é possível alterar para o mesmo curso.")
            }

            user.curso = dto.curso

            return await this.userRepository.update(user)
        }
        catch(error)
        {
            if(error instanceof ConflictException || error instanceof NotFoundException)
            {
                throw error
            }
            else
            {
                throw new InternalServerErrorException("Erro ao atualizar curso do usuário.")
            }
        }
    }
    
}