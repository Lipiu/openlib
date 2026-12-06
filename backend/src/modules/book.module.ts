import { Module } from "@nestjs/common";
import { BookController } from "../controllers/book.controller.js";
import { BookService } from "../services/book.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Book } from "../models/book.model.js";

@Module({
    imports: [TypeOrmModule.forFeature([Book])],
    controllers: [BookController],
    providers: [BookService],
})

export class BookModule{}