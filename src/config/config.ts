import dotenv from 'dotenv';

dotenv.config();

const MYSQL_HOST = process.env.MYSQL_HOST || 'localhost';
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || 'appdata';
const MYSQL_USER = process.env.MYSQL_USER || 'root';
const MYSQL_PASS = process.env.MYSQL_PASS || '';

const SERVER_HOSTNAME = process.env.SERVER_HOSTNAME || 'localhost';
const SERVER_PORT = process.env.SERVER_PORT || '3000';

const MYSQL = {
    host : MYSQL_HOST,
    database : MYSQL_DATABASE,
    user : MYSQL_USER,
    password : MYSQL_PASS
}



const SERVER = {
    hostname : SERVER_HOSTNAME,
    port:SERVER_PORT
}

const config = {
 server : SERVER,
 mysql : MYSQL
}

export default config;

