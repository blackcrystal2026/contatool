import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // <--- Importante: Hace que Prisma esté disponible en toda la app sin importarlo mil veces
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <--- Exportamos el servicio para que otros lo usen
})
export class PrismaModule {}
