import { Body, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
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

  create(book: Book): Promise<Book> {
    return this.bookRepository.save(book);
  }

  async remove(isbn: string): Promise<void> {
    const result = await this.bookRepository.delete({ isbn });

    if(result.affected === 0) {
      throw new NotFoundException('Book with ISBN: ' + isbn + ' not found.');
    }
  }
  
  findAll(): Promise<Book[]> {
    return this.bookRepository.find();
  }

  findByTitle(title: string): Promise<Book[]> {
    return this.bookRepository.find({
      where: { title: ILike(`%${title}%`)}
    });
  }

  findByAuthor(authorName: string): Promise<Book[]> {
    return this.bookRepository.find({
      where: { author: ILike(`%${authorName}%`)}
    });
  }

  async findByIsbn(isbn: string): Promise<Book[]> {
    return this.bookRepository.find({
      where: { isbn: ILike(`%${isbn}%`)}
    });
  }
}