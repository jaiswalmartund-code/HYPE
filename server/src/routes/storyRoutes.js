import express from 'express'
import { getStories, likeStory } from '../controllers/storyController.js'

const router = express.Router()

router.route('/')
  .get(getStories)

router.route('/:id/like')
  .post(likeStory)

export default router
