import express from 'express'
import { deleteUser, getUsers, postUser, updateUser } from '../controllers/userController.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   name: Usuários (ocrd)
 *   description: Gestão de usuários (cadastrar, editar, excluir)
 */

/**
 * @swagger
 * /ocrd/:
 *   get:
 *     summary: Lista todos os usuários
 *     tags: [Usuários (ocrd)]
 *     responses:
 *       200:
 *         description: Tabela de usuários retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get('/', getUsers)

/**
 * @swagger
 * /ocrd/adicionar:
 *   post:
 *     summary: Cadastra um novo usuário
 *     tags: [Usuários (ocrd)]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso
 */
router.post('/adicionar', postUser)

/**
 * @swagger
 * /ocrd/deletar/{id}:
 *   delete:
 *     summary: Exclui um usuário pelo id
 *     tags: [Usuários (ocrd)]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: id do usuário que será removido
 *     responses:
 *       200:
 *         description: usuário excluído com sucesso
 */
router.delete('/deletar/:id', deleteUser)

/**
 * @swagger
 * /ocrd/editar/{id}:
 *   put:
 *     summary: editar um usuário pelo id
 *     tags: [Usuários (ocrd)]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: id do usuário que será editado
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Usuário editado com sucesso
 */
router.put('/editar/:id', updateUser)

export default router