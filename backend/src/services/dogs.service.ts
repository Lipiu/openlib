import { Body, Injectable } from '@nestjs/common';
import { DogDto } from '../dtos/dog.dto.js';

@Injectable()
export class DogsService {
  private readonly dogs: DogDto[] = [];
  create(@Body() dog: DogDto) {
    this.dogs.push(dog);
  }

  remove() {
    this.dogs.pop();
  }
  
  findAll(): DogDto[] {
    throw new Error('err');
    
  }
}