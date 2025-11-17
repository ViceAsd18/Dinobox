import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Encomienda } from 'src/encomienda/entities/encomienda.entity';
import { EncomiendasService } from './encomiendas.service';
import { EncomiendasController } from './encomiendas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Encomienda])],
  controllers: [EncomiendasController],
  providers: [EncomiendasService],
})
export class EncomiendasModule {}
