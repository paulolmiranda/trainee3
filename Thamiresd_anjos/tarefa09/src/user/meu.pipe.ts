import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class MeuPipe implements PipeTransform {
    transform(value:any){
        if(value !== "admin"){
       throw new BadRequestException("Você não é administrador");
    }
    return value;
    console.log(value);
    }
}