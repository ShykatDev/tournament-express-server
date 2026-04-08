import dotenv from 'dotenv';

dotenv.config();

const env = {
  PORT: process.env.PORT,
  DB_URL: process.env.DATABASE_URL,
};

export default Object.freeze(env);
