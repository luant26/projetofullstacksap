import pool from '../db.js'

/**
 * Controlador para operações de usuários (Clientes/Fornecedores)
 * Valida cardtype ('C' para Cliente, 'F' para Fornecedor)
 */

//Verfica se o tipo de cartão é C ou F
const isValidcardtype = (type) => ['C', 'F'].includes(type)

//Lista todos os usuários
export const getUsers = async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM ocrd')
        res.status(200).json(rows)
    } catch (err) {
        console.error('Erro ao buscar usuários:', err.message)
        res.status(500).json({ error: 'Erro ao buscar usuários' })
    }
}

//Cria um novo usuário
export const postUser = async (req, res) => {
    const { cardname, cardcode, cardtype } = req.body

//Verificação do tipo de usuário
    if (!isValidcardtype(cardtype)) {
        return res.status(400).json({ 
            error: 'Tipo inválido. Use "C" para Cliente ou "F" para Fornecedor' 
        })
    }

    try {
        const { rows } = await pool.query(
            'INSERT INTO ocrd (cardname, cardcode, cardtype) VALUES ($1, $2, $3) RETURNING *',
            [cardname, cardcode, cardtype]
        )
        
//Retorno de criação de usuário (sucesso)
        res.status(201).json({
            success: true,
            data: rows[0],
            message: 'Usuário criado com sucesso'
        })
    } catch (err) {
        console.error('Erro ao criar usuário:', err.message)
        
//Tratamento caso o código do usuário já exista
        if (err.code === '23505') {
            return res.status(400).json({ error: 'Código de usuário já existe' })
        }
        
        res.status(500).json({ error: 'Erro ao criar usuário' })
    }
}

//Remove o usuário pelo id dele
export const deleteUser = async (req, res) => {
    const { id } = req.params

    try {
        const { rowCount, rows } = await pool.query(
            'DELETE FROM ocrd WHERE id = $1 RETURNING *',
            [id]
        )

        if (rowCount === 0) {
            return res.status(404).json({ error: 'Usuário não encontrado' })
        }

        res.json({ 
            success: true,
            data: rows[0],
            message: 'Usuário removido com sucesso'
        })
    } catch (err) {
        console.error('Erro ao remover usuário:', err.message)
        res.status(500).json({ error: 'Erro ao remover usuário' })
    }
}

//Faz a atualização de um usuário existente
export const updateUser = async (req, res) => {
    const { id } = req.params
    const { cardname, cardcode, cardtype } = req.body

    if (!isValidcardtype(cardtype)) {
        return res.status(400).json({ 
            error: 'Tipo inválido. Use "C" para Cliente ou "F" para Fornecedor' 
        })
    }

    try {
        const { rowCount, rows } = await pool.query(
            `UPDATE ocrd 
             SET cardname = $1, cardcode = $2, cardtype = $3 
             WHERE id = $4 
             RETURNING *`,
            [cardname, cardcode, cardtype, id]
        )

        if (rowCount === 0) {
            return res.status(404).json({ error: 'Usuário não encontrado' })
        }

        res.json({
            success: true,
            data: rows[0],
            message: 'Usuário atualizado com sucesso'
        })
    } catch (err) {
        console.error('Erro ao atualizar usuário:', err.message)
        res.status(500).json({ error: 'Erro ao atualizar usuário' })
    }
}