import { BadRequestException, Body, Controller, Delete, ForbiddenException, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Query, Req } from "@nestjs/common";
import { BookService } from "../services/book.service.js";
import { Book } from "../models/book.model.js";

@Controller('books')
export class BookController {
    constructor(private readonly bookService: BookService){}
    
    @Post()
    async create(@Body() book: Book) {
        return this.bookService.create(book);
    }

    @Delete(':isbn')
    @HttpCode(204)
    remove(@Param('isbn') isbn: string) {
        return this.bookService.remove(isbn);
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