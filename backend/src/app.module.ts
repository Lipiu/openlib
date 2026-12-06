import { Module } from "@nestjs/common";
import { BookModule } from "./modules/book.module.js";
import { HomeModule } from "./modules/home.module.js";

@Module({
    imports: [
        BookModule,
        HomeModule,
    ],
})

export class AppModule{}