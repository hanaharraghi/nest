import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProduitDto } from 'src/produit/createProduit.dto';
import { Produit } from 'src/produit/produit.models';
import { MongoRepository, ObjectId } from 'typeorm';

@Injectable()
export class ProduitService {
    getProduitHello():string{
        return "Hello Produit Service"
    }

    constructor( @InjectRepository(Produit) private readonly produitRepository: MongoRepository<Produit>){}

    async createProduit(data:Partial<CreateProduitDto>){
        try{
            
           if (!data){
            throw new NotFoundException()
           }
           const produitnew= await this.produitRepository.create(data as any)
             return await this.produitRepository.save(produitnew)   
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)   

        };
    }

    async findAllProduits():Promise<Produit[]>{
        try{
            const produits= await this.produitRepository.find()
            return produits
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)        
        }
    }
    async findProduitById(id:ObjectId):Promise<Produit | null>{
        try{
            const produit= await this.produitRepository.findOneBy({id})
            return produit
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)        
        }   
    }
    async updateProduitById(id:ObjectId, data:Partial<CreateProduitDto>):Promise<Produit>{
        try{
            const produit= await this.produitRepository.findOneBy({id})
            if(!produit){
                throw new NotFoundException()
            }

            const res=await this.produitRepository.update(id, data as any)
           return  await this.produitRepository.findOneBy({id}) as Produit
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)        
        }
    }
    async deleteProduitById(id:string):Promise<void>{
        try{

            await this.produitRepository.delete(id)
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)        
        }   
    }
    async findProduitByName(name:string):Promise<Produit | null>{
        try{
            const produit= await this.produitRepository.findOneBy({libelle:name})
            return produit
        }catch(error){
            console.log('erreur'+error.message)
            throw new InternalServerErrorException(error.message)        
        }
    }
}
