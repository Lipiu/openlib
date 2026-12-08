import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Book } from '../models/book.model.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { EmptyFieldException } from '../exceptions/empty-fields.exception.js';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ){}

  async create(book: Book): Promise<Book> {
    if(!book.title?.trim || !book.author.trim()) {
      throw new EmptyFieldException();
    }
    if(!this.validateIsbn(book.isbn)) {
      throw new BadRequestException('Invalid ISBN format');
    }
    
    const existingBook = await this.bookRepository.exists({
      where: { isbn: book.isbn }
    });

    if(existingBook) {
      throw new BadRequestException('Book with ISBN: ' + book.isbn + ' already exists');
    }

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

  validateIsbn(isbn: string) {
    // regex expression to validate isbn (only checks format, [10 or 13 digits], not the checksum (not needed for now))
    let regex = new RegExp(/^(?=(?:[^0-9]*[0-9]){10}(?:(?:[^0-9]*[0-9]){3})?$)[\d-]+$/);

    if(isbn == null) {
      throw new EmptyFieldException();
    }

    if(regex.test(isbn)){
      return true;
    } else {
      return false;
    }
  }
}