import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 8585, () =>
    console.log(`Notre serveur tourne sur le port : ${process.env.PORT}`),
  );
}
void bootstrap();
