import { Injectable } from "@nestjs/common";

@Injectable()
export class HomeService {
    homeMessage(){
        return 'Home Page';
    }
}