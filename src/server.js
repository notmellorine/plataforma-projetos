import express from 'express';
import routes from './routes.js';
import 'dotenv/config';

const app = express();

app.use(express.json());

app.use(routes);

const PORT = 3333;
app.listen(PORT, () => {
  console.log(`DevHub Server rodando na porta ${PORT}`);
});