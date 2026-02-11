import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.filmes.createMany({
        data: [
           {
    title: "Interestelar",
    description: "Exploradores viajam pelo espaço em busca de um novo lar para a humanidade.",
    duration: 169,
    genre: "Ficção Científica",
    rating: 9.20,
    available: true
  },
  {
    title: "O Poderoso Chefão",
    description: "A história da família mafiosa Corleone.",
    duration: 175,
    genre: "Crime",
    rating: 9.70,
    available: true
  },
  {
    title: "Vingadores: Ultimato",
    description: "Os heróis restantes enfrentam Thanos em uma batalha final.",
    duration: 181,
    genre: "Ação",
    rating: 8.90,
    available: true
  },
  {
    title: "Parasita",
    description: "Uma família pobre se infiltra na casa de uma família rica.",
    duration: 132,
    genre: "Drama",
    rating: 8.60,
    available: true
  },
  {
    title: "Coringa",
    description: "A origem do vilão mais icônico de Gotham.",
    duration: 122,
    genre: "Drama",
    rating: 8.40,
    available: false
  },
  {
    title: "Toy Story",
    description: "Brinquedos ganham vida quando humanos não estão por perto.",
    duration: 81,
    genre: "Animação",
    rating: 8.30,
    available: true
  },
  {
    title: "Cidade de Deus",
    description: "A vida no subúrbio violento do Rio de Janeiro.",
    duration: 130,
    genre: "Crime",
    rating: 8.80,
    available: true
  },
  {
    title: "Matrix",
    description: "Um hacker descobre a verdadeira natureza da realidade.",
    duration: 136,
    genre: "Ficção Científica",
    rating: 8.70,
    available: true
  },
  {
    title: "Titanic",
    description: "Uma história de amor a bordo do navio Titanic.",
    duration: 195,
    genre: "Romance",
    rating: 7.90,
    available: true
  },
  {
    title: "O Senhor dos Anéis: A Sociedade do Anel",
    description: "Um hobbit parte em jornada para destruir um anel poderoso.",
    duration: 178,
    genre: "Fantasia",
    rating: 9.00,
    available: true
  }
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });