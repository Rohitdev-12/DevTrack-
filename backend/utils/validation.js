const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const STATUSES = ['Open', 'In Progress', 'Resolved'];

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function validateIssue(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Provide an issue object.');
  }
  const allowedFields = ['title', 'description', 'priority', 'status'];
  const unknownFields = Object.keys(body).filter(field => !allowedFields.includes(field));
  if (unknownFields.length) {
    throw new HttpError(400, `Unknown field(s): ${unknownFields.join(', ')}.`);
  }
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  if (!title || title.length > 100) throw new HttpError(400, 'Title must contain 1–100 characters.');
  if (!description || description.length > 1000) throw new HttpError(400, 'Description must contain 1–1000 characters.');
  const priority = body.priority === undefined ? 'Medium' : body.priority;
  const status = body.status === undefined ? 'Open' : body.status;
  if (!PRIORITIES.includes(priority)) throw new HttpError(400, 'Invalid priority.');
  if (!STATUSES.includes(status)) throw new HttpError(400, 'Invalid status.');
  return { title, description, priority, status };
}

function validateId(id) {
  if (typeof id !== 'string' || !/^[a-fA-F0-9]{24}$/.test(id)) {
    throw new HttpError(400, 'Invalid issue ID.');
  }
  return id;
}
module.exports = { PRIORITIES, STATUSES, HttpError, validateIssue, validateId };
