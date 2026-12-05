import { Body, Controller, Get, HttpException, HttpStatus, Param, Post, Req } from "@nestjs/common";
import { DogsService } from "../services/dogs.service.js";
import { DogDto } from "../dtos/dog.dto.js";

@Controller('dogs')
export class DogsController {
    constructor(private readonly dogsService: DogsService){}
    
    @Post()
    async create(@Body() dogDto: DogDto) {
        this.dogsService.create(dogDto);
    }

    @Get()
    async findAll() {
        try {
            return await this.dogsService.findAll();
        } catch (error) {
            throw new HttpException ({
                status: HttpStatus.FORBIDDEN,
                error: 'This is forbidden',
            }, HttpStatus.FORBIDDEN, {
                cause: error
            });
        }
    }
}