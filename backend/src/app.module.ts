import { Module } from "@nestjs/common";
import { BookModule } from "./modules/book.module.js";
import { HomeModule } from "./modules/home.module.js";
import { DatabaseModule } from "./modules/database.module.js";
import { ConfigModule } from "@nestjs/config";

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        BookModule,
        HomeModule,
        DatabaseModule,
    ],
})

export class AppModule{}