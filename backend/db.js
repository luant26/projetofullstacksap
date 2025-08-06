import pg from 'pg'
import dotenv from 'dotenv'



dotenv.config()

const {Pool} = pg

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

pool.connect()
.then(()=> console.log('Conexão com banco de dados realizada com sucesso!'))
.catch(err => console.error('Erro ao se conectar com o banco de dados.'))

export default pool