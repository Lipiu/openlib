import { Module } from "@nestjs/common";
import { DogsModule } from "./modules/dogs.modules.js";

@Module({
    imports: [DogsModule],
})

export class AppModule{}