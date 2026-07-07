import 'dotenv/config'; // <-- Mova para a primeira linha absoluta
import express from 'express';
import cors from 'cors'; 
import routes from './routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(routes);

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`DevHub Server rodando na porta ${PORT}`);
});