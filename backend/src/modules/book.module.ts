import { Module } from "@nestjs/common";
import { BookController } from "../controllers/book.controller.js";
import { BookService } from "../services/book.service.js";

@Module({
    controllers: [BookController],
    providers: [BookService],
})

export class BookModule{}