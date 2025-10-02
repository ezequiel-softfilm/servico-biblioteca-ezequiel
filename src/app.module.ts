import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './app/users/users.module';
import { AuthModule } from './app/auth/auth.module';
import { BooksModule } from './app/books/books.module';
import { LoansModule } from './app/loans/loans.module';

@Module({
    imports:
    [
        ConfigModule.forRoot(
        {
            isGlobal: true
        }),
        TypeOrmModule.forRoot(
        {
            type: 'mysql',
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            username: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            synchronize: true,
            autoLoadEntities: true,
        }),
        UsersModule,
        AuthModule,
        BooksModule,
        LoansModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
