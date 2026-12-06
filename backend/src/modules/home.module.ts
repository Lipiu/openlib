import { Module } from "@nestjs/common";
import { HomeController } from "../controllers/home.controller.js";
import { HomeService } from "../services/home.service.js";

@Module({
    controllers: [HomeController],
    providers: [HomeService],
})

export class HomeModule{}