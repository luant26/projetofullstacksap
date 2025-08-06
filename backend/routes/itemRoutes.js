import express from 'express'
import { getItems, postItem, deleteItem, updateItem } from '../controllers/itemController.js'

const router = express.Router()

/**
 * @swagger
 * tags:
 *   name: Items (oitm)
 *   description: Gestão de Items (cadastro, edição e exclusão)
 */

/**
 * @swagger
 * /oitm/:
 *   get:
 *     summary: Lista todos os Items
 *     tags: [Items (oitm)]
 *     responses:
 *       200:
 *         description: Tabela de Items retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               Items:
 *                 $ref: '#/components/schemas/Item'
 */
router.get('/', getItems)

/**
 * @swagger
 * /oitm/adicionar:
 *   post:
 *     summary: Adicionar um novo item
 *     tags: [Items (oitm)]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       201:
 *         description: Item cadastrado com sucesso
 */
router.post('/adicionar', postItem)

/**
 * @swagger
 * /oitm/deletar/{id}:
 *   delete:
 *     summary: Excluir um item pelo id
 *     tags: [Items (oitm)]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: id do item que será excluído
 *     responses:
 *       200:
 *         description: item excluído com sucesso
 */
router.delete('/deletar/:id', deleteItem)

/**
 * @swagger
 * /oitm/editar/{id}:
 *   put:
 *     summary: editar um item pelo id
 *     tags: [Items (oitm)]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: id do item que será editado
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: item editado com sucesso
 */
router.put('/editar/:id', updateItem)

export default router