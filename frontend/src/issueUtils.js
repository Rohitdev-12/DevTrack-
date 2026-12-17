export const statuses = ['Open', 'In Progress', 'Resolved'];
export const priorities = ['Low', 'Medium', 'High', 'Critical'];
export const blankIssue = { title: '', description: '', priority: 'Medium', status: 'Open' };

export function filterIssues(issues, search, status, priority) {
  const query = search.trim().toLowerCase();
  return issues.filter(item =>
    (item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) &&
    (status === 'All' || item.status === status) &&
    (priority === 'All' || item.priority === priority)
  );
}
export function issueStats(issues) {
  return { total: issues.length, open: issues.filter(i => i.status === 'Open').length,
    progress: issues.filter(i => i.status === 'In Progress').length,
    resolved: issues.filter(i => i.status === 'Resolved').length };
}
