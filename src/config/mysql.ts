import mysql from 'mysql';
import config from './config';

const params = {
    user : config.mysql.user,
    host : config.mysql.host,
    database : config.mysql.database,
    password : config.mysql.password
}

const Connect = async()=>
    new Promise<mysql.Connection>((resolve,reject)=>{
        const connection = mysql.createConnection(params);

        connection.connect((error)=>{
            if(error){
                reject(error);
                return;
            }
            resolve(connection);
        });
    });
    const Query = async (connection: mysql.Connection, query: string,params?: any[]) =>
    new Promise((resolve, reject) => {
        connection.query(query,params,(error, result) => {
            if (error) {
                console.log(error);
                return;
            }

            resolve(result);
        });
    });

    export {Connect,Query};