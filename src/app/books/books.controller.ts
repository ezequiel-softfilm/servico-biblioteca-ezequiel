import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Inject, HttpCode } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { RolesGuard } from '../auth/roles.guard';
import { CreateBookUseCase } from './use-cases/create-book.use-case';
import { UpdateBookUseCase } from './use-cases/update-book.use-case';
import { Roles } from '../auth/roles.decorator';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { FindByIdBookUseCase } from './use-cases/find-by-id.use-case';
import { FindByAllBookUseCase } from './use-cases/find-by-all.use-case';
import { DeleteBookUseCase } from './use-cases/delete-book.use-case';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('books')
export class BooksController
{
    @Inject(CreateBookUseCase)
    private readonly createBookUseCase: CreateBookUseCase

    @Inject(UpdateBookUseCase)
    private readonly updateBookUseCase: UpdateBookUseCase

    @Inject(FindByIdBookUseCase)
    private readonly findByIdBookUseCase: FindByIdBookUseCase

    @Inject(FindByAllBookUseCase)
    private readonly findByAllBookUseCase: FindByAllBookUseCase

    @Inject(DeleteBookUseCase)
    private readonly deleteBookUseCase: DeleteBookUseCase

    @Post()
    @HttpCode(201)
    @Roles("Administrador", "Coordenador", "Professor")
    async create(@Body() dto: CreateBookDto)
    {
        return await this.createBookUseCase.execute(dto)
    }

    @Patch(":id")
    @Roles("Administrador", "Coordenador", "Professor")
    async update(
        @Param("id") id: string,
        @Body() dto: UpdateBookDto
    )
    {
        return await this.updateBookUseCase.execute(id, dto)
    }

    @Get()
    @Roles("Administrador", "Coordenador", "Professor", "Aluno")
    async findByAll()
    {
        return this.findByAllBookUseCase.execute()
    }

    @Get(":id")
    @Roles("Administrador", "Coordenador", "Professor", "Aluno")
    async findById(
        @Param("id")id: string
    )
    {
        return this.findByIdBookUseCase.execute(id)
    }

    @Delete(":id")
    @HttpCode(204)
    async delete(
        @Param("id") id: string
    )
    {
        await this.deleteBookUseCase.execute(id)
    }
}
