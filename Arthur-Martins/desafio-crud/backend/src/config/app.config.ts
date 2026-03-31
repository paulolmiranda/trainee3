import { config } from 'dotenv';

// Carrega as variáveis de ambiente do arquivo .env
config();

// Exporta um objeto com as configurações validadas
export const appConfig = {
  port: parseInt(process.env.PORT, 10) || 3000,
  
  database: {
    type: 'postgres' as const,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'crud_tasks',
    autoLoadEntities: true,
    synchronize: true,
  },
};
