import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PeriodsModule } from './periods/periods.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/POS_InternalClients'),
    PeriodsModule,
  ],
})
export class AppModule {}
