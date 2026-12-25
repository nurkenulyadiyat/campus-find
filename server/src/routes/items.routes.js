import { Router } from 'express';
import * as controller from '../controllers/items.controller.js';
import validateId from '../middleware/validateId.js';

const router = Router();

router.get('/', controller.listItems);
router.get('/:id', validateId, controller.getItem);
router.post('/', controller.createItem);
router.put('/:id', validateId, controller.updateItem);
router.delete('/:id', validateId, controller.deleteItem);

export default router;
