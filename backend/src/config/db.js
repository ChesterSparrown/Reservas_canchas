/*conexcion con la base de datos posgred*/

import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool  = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

pool.connect()
    .then(() =>  console.log('conectado a postgreSql correctamente.'))
    .catch((e) => console.error('Error en la conexcion: ', e.message));


