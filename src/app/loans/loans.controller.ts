import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Inject, HttpCode } from '@nestjs/common';
import { CreateLoanDto } from './dto/create-loan.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guards';
import { RolesGuard } from '../auth/roles.guard';
import { CreateLoanUseCase } from './use-case/create-loan.use-case';
import { ReturnLoanDto } from './dto/return-loan.dto';
import { ReturnLoanUseCase } from './use-case/return-loan.use-case';
import { FindAllLoanUseCase } from './use-case/find-all.use-case';
import { FindByIdLoanUseCase } from './use-case/find-by-id.use-case';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('loans')
export class LoansController
{
    @Inject(FindAllLoanUseCase)
    private readonly findAllLoanUseCase: FindAllLoanUseCase

    @Inject(FindByIdLoanUseCase)
    private readonly findByIdLoanUseCase: FindByIdLoanUseCase

    @Inject(CreateLoanUseCase)
    private readonly createLoanUseCase: CreateLoanUseCase

    @Inject(ReturnLoanUseCase)
    private readonly returnLoanUseCase: ReturnLoanUseCase

    @Get()
    @HttpCode(200)
    findAll()
    {
        return this.findAllLoanUseCase.execute()
    }

    @Get("/:id")
    @HttpCode(200)
    findById(@Param("id") id: string)
    {
        return this.findByIdLoanUseCase.execute(id)
    }

    @Post()
    @Roles("Administrador", "Professor", "Coordenador")
    @HttpCode(201)
    async create(@Body() dto: CreateLoanDto)
    {
        return await this.createLoanUseCase.execute(dto)
    }

    @Patch("/return")
    @Roles("Administrador", "Professor", "Coordenador")
    @HttpCode(204)
    async return(@Body() dto: ReturnLoanDto)
    {
        await this.returnLoanUseCase.execute(dto)
    }
}
