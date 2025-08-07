import pkg from "pg";
import dotenv from "dotenv";


const { Pool } = pkg;
dotenv.config();

const DBSERVER = process.env.DBSERVER
const DBUSER = process.env.DBUSER
const DBPASSWORD = process.env.DBPASSWORD
const DBHOST = process.env.DBHOST
const DBPORT = process.env.DBPORT
const DB = process.env.DB
    


export default new Pool({
    connectionString: `${DBSERVER}://${DBUSER}:${encodeURIComponent(`${DBPASSWORD}`)}@${DBHOST}:${DBPORT}/${DB}`,
});