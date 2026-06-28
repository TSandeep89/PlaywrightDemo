import dotenv from 'dotenv';
import path from 'path';

const envFile = path.resolve(__dirname, '../.env');

dotenv.config({ path: envFile });

export const env = {
  BASE_URL: process.env.BASE_URL ?? 'https://www.saucedemo.com/',
  USERNAME: process.env.USERNAME ?? 'standard_user',
  PASSWORD: process.env.PASSWORD ?? 'secret_sauce',
  API_BASE_URL: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  TIMEOUT: Number(process.env.TIMEOUT ?? 15000),
};
