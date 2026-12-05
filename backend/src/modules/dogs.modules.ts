import { Module } from "@nestjs/common";
import { DogsController } from "../controllers/dogs.controller.js";
import { DogsService } from "../services/dogs.service.js";

@Module({
    controllers: [DogsController],
    providers: [DogsService],
})

export class DogsModule{}