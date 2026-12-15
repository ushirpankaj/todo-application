const express = require('express')
const router = express.Router()
const todoController = require('../controllers/todoController')

router.post('/create', todoController.create)
router.get('/', todoController.getAll)
router.get('/:id', todoController.getById)
router.put('/update', todoController.update)
router.delete('/:id', todoController.delete)
router.patch('/updatecompleted/:id', todoController.updatecompleted)

module.exports = router
