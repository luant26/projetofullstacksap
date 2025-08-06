import pool from '../db.js'

/**
 * Controlador para operações CRUD de itens
 * Todas as rotas incluem tratamento básico de erros
 */

//Lista todos os itens
export const getItems = async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM oitm')
        return res.json(rows)
    } catch (error) {
        console.error('Erro ao buscar itens:', error.message)
        return res.status(500).json({ error: 'Erro ao se conectar' })
    }
}

//Cria um novo item
export const postItem = async (req, res) => {
    const { itemcode, itemname, quantity } = req.body

//Valida os campos obrigatórios
    if (!itemname || !itemcode) {
        return res.status(400).json({ message: 'itemname e itemcode são obrigatórios' })
    }

    try {
        const result = await pool.query(
            'INSERT INTO oitm (itemcode, itemname, quantity) VALUES ($1, $2, $3) RETURNING *',
            [itemcode, itemname, quantity]
        )
        
//Retorno de sucesso para criação de item
        res.status(201).json({
            message: 'Item criado com sucesso',
            item: result.rows[0],  // Alterado de 'user' para 'item'
        })
    } catch (err) {
        console.error('Erro ao criar item:', err.message)
        
//Tratamento para o item caso possuam o mesmo código
        if (err.code === '23505') {
            return res.status(400).json({ error: 'Código do item já existe' })
        }
        
        res.status(500).json({ error: 'Erro ao inserir Item' })
    }
}

//Exclui o item pelo id dele
export const deleteItem = async (req, res) => {
    const { id } = req.params

    try {
        const result = await pool.query(
            'DELETE FROM oitm WHERE id = $1 RETURNING *',
            [id]
        )

//Verifica se o item existe antes de deletar ele
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Item não encontrado' })
        }

        res.status(200).json({
            message: 'Item deletado com sucesso',
            item: result.rows[0],
        })

    } catch (err) {
        console.error('Erro ao deletar item:', err.message)
        res.status(500).json({ error: 'Erro ao deletar item' })
    }
}

//Vai atualizar o item
export const updateItem = async (req, res) => {
    const { id } = req.params
    const { itemname, itemcode, quantity } = req.body

    try {
        const result = await pool.query(
            `UPDATE oitm 
             SET itemname = $1, itemcode = $2, quantity = $3 
             WHERE id = $4 
             RETURNING *`,
            [itemname, itemcode, quantity, id]
        )

//Verifica se o item existe antes de fazer a atualização
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Item não encontrado' })
        }

        res.status(200).json({
            message: 'Item atualizado com sucesso',
            item: result.rows[0],
        })
    } catch (err) {
        console.error('Erro ao atualizar item:', err.message)
        res.status(500).json({ error: 'Erro ao atualizar item' })
    }
}