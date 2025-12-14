import { Module } from '@nestjs/common';
import { ProduitController } from './produit.controller';
import { Type } from 'class-transformer';
import { Produit } from './produit.models';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { ProduitService } from 'src/service/produit/produit.service';

@Module({
    imports: [TypeOrmModule.forFeature([Produit])],
    controllers: [ProduitController],
    providers: [ProduitService],
})
export class ProduitModule {}
