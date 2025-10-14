import dotenv from 'dotenv';
import {Secret} from 'jsonwebtoken';


dotenv.config();

const MYSQL_HOST = process.env.MYSQL_HOST || 'localhost';
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || 'appdata';
const MYSQL_USER = process.env.MYSQL_USER || 'root';
const MYSQL_PASS = process.env.MYSQL_PASS || '';

const SERVER_HOSTNAME = process.env.SERVER_HOSTNAME || 'localhost';
const SERVER_PORT = process.env.SERVER_PORT || '3000';

const JWT_SECRET : Secret = process.env.JWT_SECRET || "default_secret_key";
const JWT_EXPIRES_IN : number = process.env.JWT_EXPIRES_IN ? Number(process.env.JWT_EXPIRES_IN): 3600;

const JWT = {
    secret : JWT_SECRET,
    expires : JWT_EXPIRES_IN
}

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
 mysql : MYSQL,
 jwtconfig : JWT
}

export default config;

