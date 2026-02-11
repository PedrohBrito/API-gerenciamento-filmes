import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.movie.create({ data });
};

export const findAll = async (filters = {}) => {
    const { titulo, descricao, duracao, genero, nota, available, createdAt } = filters;
    const where = {};

    if (titulo) where.titulo = {contains: titulo,mode: "insensitive",};
    if (descricao) where.descricao = { contains: descricao, mode: 'insensitive' };
    if (duracao !== undefined) where.duracao = parseInt(duracao);
    if (genero) where.genero = { contains: genero, mode: 'insensitive' };
    if (nota !== undefined) where.nota = parseFloat(nota);
    if (available !== undefined) where.available = available === 'true';
    if (createdAt) where.createdAt = { gte: new Date(createdAt) };

    return await prisma.movie.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.movie.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.movie.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.movie.delete({
        where: { id: parseInt(id) },
    });
};

export const findByTitle = async (titulo) => {
  return await prisma.movie.findFirst({
    where: {
      title: {
        equals: titulo,
        mode: "insensitive"
      }
    }
  });
};
