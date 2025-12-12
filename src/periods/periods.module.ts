import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PeriodsController } from './periods.controller';
import { PeriodsService } from './periods.service';
import { PeriodSchema } from './schema/periods.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Period', schema: PeriodSchema ,  collection: 'InternalClients'  }]),
  ],
  controllers: [PeriodsController],
  providers: [PeriodsService],
  exports: [PeriodsService],
})
export class PeriodsModule {}
