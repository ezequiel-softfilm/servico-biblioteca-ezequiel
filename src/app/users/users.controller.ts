import { Body, Controller, Delete, Get, HttpCode, Inject, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { FindAllUserUseCase } from './use-cases/find-all-user.use-case';
import { FindByIdUserUseCase } from './use-cases/find-by-id.use-case';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateUserUseCase } from './use-cases/create-user.use-case';
import { UpdateUserUseCase } from './use-cases/update-user.use-case';
import { UpdateCursoUserUseCase } from './use-cases/update-curso-user.use-case';
import { DeleteUserUseCase } from './use-cases/delete-user.use-case';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateCursoUserDto } from './dto/update-curso-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController
{
    @Inject(FindAllUserUseCase)
    private readonly findAllUserUseCase: FindAllUserUseCase

    @Inject(FindByIdUserUseCase)
    private readonly findByIdUserUseCase: FindByIdUserUseCase

    @Inject(CreateUserUseCase)
    private readonly createUserUseCase: CreateUserUseCase
    
    @Inject(UpdateUserUseCase)
    private readonly updateUserUseCase: UpdateUserUseCase

    @Inject(UpdateCursoUserUseCase)
    private readonly updateCursoUserUseCase: UpdateCursoUserUseCase

    @Inject(DeleteUserUseCase)
    private readonly deleteUserUseCase: DeleteUserUseCase

    @Get()
    @Roles("Administrador", "Professor", "Coordenador")
    async findAll()
    {
        return await this.findAllUserUseCase.execute()
    }

    @Get(":id")
    @Roles("Administrador", "Professor", "Coordenador")
    async findById(@Param("id") id: string)
    {
        return await this.findByIdUserUseCase.execute(id)
    }

    @Post()
    @Roles("Administrador", "Coordenador")
    @HttpCode(201)
    async create(@Body() createUserDto: CreateUserDto)
    {
        return await this.createUserUseCase.execute(createUserDto)
    }

    @Patch(":id")
    @Roles("Administrador", "Coordenador")
    async update(
        @Param("id") id: string,
        @Body() updateUserDto: UpdateUserDto
    )
    {
        return await this.updateUserUseCase.execute(id, updateUserDto)
    }

    @Patch(":id/curso")
    @Roles("Administrador", "Coordenador")
    async updateCurso(
        @Param("id") id: string,
        @Body() updateCursoUserDto: UpdateCursoUserDto
    )
    {
        return await this.updateCursoUserUseCase.execute(id, updateCursoUserDto)
    }

    @Delete(":id")
    @Roles("Administrador", "Coordenador")
    @HttpCode(204)
    async delete(@Param("id") id: string)
    {
        await this.deleteUserUseCase.execute(id)
    }
}
