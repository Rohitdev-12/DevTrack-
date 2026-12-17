const { validateIssue, validateId, HttpError } = require('../utils/validation');

// Inject the model so HTTP tests can check the API without a live database.
function createIssueController(Issue) {
  async function list(req, res) {
    const issues = await Issue.find().sort({ createdAt: -1, _id: -1 });
    res.json(issues);
  }
  async function get(req, res) {
    const issue = await Issue.findById(validateId(req.params.id));
    if (!issue) throw new HttpError(404, 'Issue not found.');
    res.json(issue);
  }
  async function create(req, res) {
    const issue = await Issue.create(validateIssue(req.body));
    res.status(201).json(issue);
  }
  async function update(req, res) {
    const id = validateId(req.params.id);
    const issue = await Issue.findByIdAndUpdate(id, validateIssue(req.body), {
      new: true, runValidators: true
    });
    if (!issue) throw new HttpError(404, 'Issue not found.');
    res.json(issue);
  }
  async function remove(req, res) {
    const issue = await Issue.findByIdAndDelete(validateId(req.params.id));
    if (!issue) throw new HttpError(404, 'Issue not found.');
    res.status(204).end();
  }
  return { list, get, create, update, remove };
}
module.exports = createIssueController;
