import { Body, Controller, ForbiddenException, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Req } from "@nestjs/common";
import { DogsService } from "../services/dogs.service.js";
import { Dog } from "../models/dog.model.js";

@Controller('dogs')
export class DogsController {
    constructor(private readonly dogsService: DogsService){}
    
    @Post()
    async create(@Body() dog: Dog) {
        return this.dogsService.create(dog);
    }

    @Get()
    async findAll() {
        return this.dogsService.findAll();
    }

    @Get('breed/:breed') // example: /dogs/breed/husky
    async findBreed(@Param('breed') breed: string) {
        return this.dogsService.findBreed(breed);
    }

    @Get(':id') // example: /dogs/{id}
    async findById(@Param('id', ParseIntPipe) id: number) {
        return this.dogsService.findById(id);
    }
}