
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"
export class CreateProduitDto{
    @IsString()
        //@IsOptional() 
    @IsNotEmpty({message:"name non vide"})
    name:string
    @IsNotEmpty()
    @IsNumber()
    price:number
}