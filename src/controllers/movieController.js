import * as model from '../models/movieModel.js';

export const getAll = async (req, res) => {
    try {
        const movie = await model.findAll(req.query);

        if (!movie || movie.length === 0) {
            return res.status(200).json({
                message: 'Nenhum filme encontrado.',
            });
        }
        res.json(movie);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filmes' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        const { titulo, descricao, duracao, genero, nota, available, createdAt } = req.body;

        if (!titulo || titulo.length < 3) return res.status(400).json({ error: 'O título (titulo) é obrigatório e deve ter pelo menos 3 caracteres!' });
        if (!duracao) return res.status(400).json({ error: 'A duração (duracao) é obrigatória!' });
        if (!genero) return res.status(400).json({ error: 'O gênero (genero) é obrigatório!' });
        if (!descricao || descricao.length < 10) return res.status(400).json({ error: 'A descrição (descricao) é obrigatória e deve ter pelo menos 10 caracteres!' });

        const numeroInteiroDuracao = parseInt(duracao);
        if (isNaN(numeroInteiroDuracao) || numeroInteiroDuracao <= 0) { return res.status(400).json({ error: 'A duração (duracao) deve ser um número inteiro positivo!' }); }
        if (numeroInteiroDuracao > 300) { return res.status(400).json({ error: 'A duração (duracao) deve ser menor ou igual a 300 minutos!' }); 
        }

        const generosPermitidos = ['Ação', 'Comédia', 'Drama', 'Ficção Científica', 'Terror', 'Animação', 'Romance', 'Suspense'];
        if(!generosPermitidos.includes(genero)) { return res.status(400).json({ error: `O gênero (genero) deve ser um dos seguintes: ${generosPermitidos.join(', ')}!` }); 
        }

        const notaFloat = parseFloat(nota);
        if (isNaN(notaFloat) || notaFloat < 0 || notaFloat > 10) { return res.status(400).json({ error: "A nota deve estar entre 0 e 10." }); 
        }

        const existeTitulo = await model.findByTitle(titulo);
        if (existeTitulo) {
            return res.status(400).json({ error: 'Já existe um filme com este título!' });
        }


        const data = await model.create({
            titulo,
            descricao,
            duracao: parseInt(duracao),
            genero,
            nota: parseFloat(nota),
            available:true,
            createdAt: new Date(createdAt),
        });

        res.status(201).json({
            message: 'Filme cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o filme.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Filme não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filme' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        const filme = await model.findById(parseInt(id));

        if (!filme) {
      return res.status(404).json({ error: "Filme não encontrado." });
    }

    if (filme.available === false) {
      return res.status(400).json({
        error: "Filmes indisponíveis não podem ser atualizados."
      });
    }

    const atualizado = await model.update(parseInt(id), req.body);

    res.json(atualizado);

  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar." });
  }
    };

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para atualizar.' });
        }

        const data = await model.update(id, req.body);
        res.json({
            message: `O filme "${data.titulo}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar filme' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para deletar.' });
        }

        await model.remove(id);
        res.json({
            message: `O filme "${exists.titulo}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar filme' });
    }
};

if (filme.nota >= 9) {
      return res.status(400).json({
        error: "Filmes com nota maior ou igual a 9 não podem ser deletados."
      });
    }

    await model.remove(parseInt(id));

    res.json({ message: "Filme deletado com sucesso." });

  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar." });
  }
};