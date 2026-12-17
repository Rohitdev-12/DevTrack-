const express = require('express');
const createIssueController = require('../controllers/issueController');
module.exports = function issueRoutes(Issue) {
  const router = express.Router();
  const controller = createIssueController(Issue);
  router.route('/').get(controller.list).post(controller.create);
  router.route('/:id').get(controller.get).put(controller.update).delete(controller.remove);
  return router;
};
