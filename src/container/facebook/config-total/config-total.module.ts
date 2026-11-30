import { Module } from '@nestjs/common';
import { ConfigTotalController } from './config-total.controller';
import { ConfigTotalService } from './config-total.service';
import {PrismaModule} from "../../../prisma/prisma.module";
import {AuthModule} from "../auth/auth.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule
  ],
  controllers: [ConfigTotalController],
  providers: [ConfigTotalService]
})
export class ConfigTotalModule {}
