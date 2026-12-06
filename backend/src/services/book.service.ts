import { Body, ForbiddenException, Injectable } from '@nestjs/common';
import { Book } from '../models/book.model.js';
import { NoContentException } from '../exceptions/no-content.exception.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ){}

  create(book: Book) {
    this.bookRepository.save(book);
    return book;
  }

  remove(book: Book) {
    return this.bookRepository.delete(book);
  }
  
  findAll() {
    return this.bookRepository.find();
  }

  findByTitle(title: string) {
    return this.bookRepository.find({
      where: { title: ILike(`%${title}%`)}
    });
  }

  findByAuthor(authorName: string) {
    return this.bookRepository.find({
      where: { author: ILike(`%${authorName}%`)}
    });
  }

  async findByIsbn(isbn: string) {
    const book = await this.bookRepository.findOneBy({ isbn });
    if(!book) {
      throw new NoContentException();
    }
    return book;
  }
}