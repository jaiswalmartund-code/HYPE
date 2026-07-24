import express from 'express'
import { getCollections } from '../controllers/collectionController.js'

const router = express.Router()

router.route('/')
  .get(getCollections)

export default router
