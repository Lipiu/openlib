import { Body, ForbiddenException, Injectable } from '@nestjs/common';
import { Dog } from '../models/dog.model.js';

@Injectable()
export class DogsService {
  private readonly dogs: Dog[] = [];

  create(dog: Dog) {
    this.dogs.push(dog);
    return dog;
  }

  remove(id: number) {
    return this.dogs.pop();
  }
  
  findAll(): Dog[] {
    return this.dogs;
  }

  findBreed(breed: string): Dog[]{
    return this.dogs.filter(dog => 
      dog.breed
        .normalize()
        .toLocaleLowerCase()
        .startsWith(breed.normalize().toLowerCase())
      );
  }

  findById(id: number): Dog | undefined {
    return this.dogs.find(dog => dog.id === id);
  }
}