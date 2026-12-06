import { Body, ForbiddenException, Injectable } from '@nestjs/common';
import { Book } from '../models/book.model.js';
import { NoContentException } from '../exceptions/no-content.exception.js';

@Injectable()
export class BookService {
  private readonly books: Book[] = [];

  create(book: Book) {
    this.books.push(book);
    return book;
  }

  remove() {
    return this.books.pop();
  }
  
  findAll(): Book[] {
    if(this.books.length === 0) {
      throw new NoContentException();
    }
    return this.books;
  }

  findByTitle(title: string): Book[]{
    return this.books.filter(book => 
      book.title
        .normalize()
        .toLocaleLowerCase()
        .startsWith(title.normalize().toLowerCase())
      );
  }

  findByAuthor(authorName: string): Book[] {
    return this.books.filter(book => 
      book.author
        .normalize()
        .toLowerCase()
        .startsWith(authorName.normalize().toLowerCase())
    );
  }

  findByIsbn(isbn: string): Book | undefined {
    return this.books.find(book => book.isbn === isbn);
  }
}