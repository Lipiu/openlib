import { HttpException, HttpStatus } from "@nestjs/common";

export class EmptyFieldException extends HttpException {
    constructor(){
        super('One or more fields are empty', HttpStatus.BAD_REQUEST);
    }
}