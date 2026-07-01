import express from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import { authMiddleware } from './middlewares/authMiddleware.js';

const prisma = new PrismaClient();
const routes = express.Router();

routes.post('/login', async (req, res) => {
  const { githubUrl } = req.body;

  const dev = await prisma.developer.findUnique({ where: { githubUrl } });
  
  if (!dev) {
    return res.status(404).json({ error: "Desenvolvedor não encontrado." });
  }

  const token = jwt.sign({ id: dev.id }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  return res.json({ dev, token });
});

routes.post('/projetos', authMiddleware, async (req, res) => {
  try {
    const { titulo, descricao, tecnologiaPrincipal } = req.body;
    
    const developerId = req.userId; 

    if (!titulo || !descricao || !tecnologiaPrincipal) {
      return res.status(400).json({ error: "Preencha todos os campos do projeto." });
    }

    const novoProjeto = await prisma.project.create({
      data: {
        titulo,
        descricao,
        tecnologiaPrincipal,
        developerId,
      },
    });

    return res.status(201).json(novoProjeto);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro interno ao cadastrar o projeto." });
  }
});

export default routes;