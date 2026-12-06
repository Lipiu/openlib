import { Controller, Get } from "@nestjs/common";
import { HomeService } from "../services/home.service.js";

@Controller()
export class HomeController {
    constructor(private readonly homeService: HomeService){}
    @Get()
    homeMessage(){
        return this.homeService.homeMessage();
    }
}