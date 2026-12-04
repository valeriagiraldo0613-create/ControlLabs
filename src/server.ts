import 'dotenv/config';
import app from './app';
import { prisma } from './db/prisma';

const PORT = Number(process.env.PORT || 5000);
const start = async (): Promise<void> => {
  await prisma.$connect();
  const server = app.listen(PORT, () => {
    console.log(`ControlLabs API corriendo en http://localhost:${PORT}`);
  });
  const shutdown = async (): Promise<void> => {
    server.close(async () => { await prisma.$disconnect(); process.exit(0); });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};
start().catch(async (error) => {
  console.error('No fue posible iniciar ControlLabs:', error);
  await prisma.$disconnect();
  process.exit(1);
});
