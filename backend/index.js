import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

//Configuração do Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API do Projeto',
      version: '1.0.0',
      description: 'Documentação da API para usuários (OCRD) e itens (OITM)',
    },
    servers: [
      { url: `http://localhost:${process.env.PORT || 5000}` }, 
    ],
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);


dotenv.config();
const app = express();


app.use(express.json());
app.use(cors());

//Rota da documentação do Swagger 
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get('/', (req, res) => {
  res.send('API funcionando! Acesse /api-docs para a documentação.');
});


app.use('/ocrd', userRoutes); 
app.use('/oitm', itemRoutes); 

//Inicialização do servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});