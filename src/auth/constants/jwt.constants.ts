import 'dotenv/config';

if (!process.env.JWT_KEY) {
  throw new Error('Falta la variable de entorno JWT_KEY');
}

export const JWT_KEY: string = process.env.JWT_KEY;
export const EXPIRES_IN = "7d";
export const TOKEN_NAME = 'auth_for_ocso'
