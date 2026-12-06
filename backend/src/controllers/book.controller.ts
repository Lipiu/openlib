import { Body, Controller, ForbiddenException, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Req } from "@nestjs/common";
import { BookService } from "../services/book.service.js";
import { Book } from "../models/book.model.js";

@Controller('books')
export class BookController {
    constructor(private readonly bookService: BookService){}
    
    @Post()
    async create(@Body() book: Book) {
        return this.bookService.create(book);
    }

    @Get()
    async findAll() {
        return this.bookService.findAll();
    }

    @Get('title/:title') // example: /books/title/{book title}
    async findByTitle(@Param('title') title: string) {
        return this.bookService.findByTitle(title);
    }

    @Get('/author/:author')
    async findByAuthor(@Param('author') authorName: string) {
        return this.bookService.findByAuthor(authorName);
    }

    @Get(':isbn') // example: /books/{book isbn}
    async findByIsbn(@Param('isbn') isbn: string) {
        return this.bookService.findByIsbn(isbn);
    }
}