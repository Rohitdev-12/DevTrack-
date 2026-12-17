import { useEffect, useRef, useState } from 'react';
import { Bug, LayoutGrid, Plus, Search, Circle, Clock3, CheckCircle2, Pencil, Trash2, X, RefreshCw, AlertTriangle, List, ArrowUpRight } from 'lucide-react';
import { api } from './api';
import { blankIssue, filterIssues, issueStats, priorities, statuses } from './issueUtils';

const slug = value => value.toLowerCase().replaceAll(' ', '-');
const dateLabel = value => new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

function IssueDialog({ issue, onClose, onSave }) {
  const [form, setForm] = useState(issue ? { title: issue.title, description: issue.description, status: issue.status, priority: issue.priority } : { ...blankIssue });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);
  function change(event) { setForm(current => ({ ...current, [event.target.name]: event.target.value })); }
  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) { setError('Enter a title and description.'); return; }
    setSaving(true); setError('');
    try { await onSave({ ...form, title: form.title.trim(), description: form.description.trim() }); }
    catch (err) { setError(err.message); setSaving(false); }
  }
  return <dialog ref={dialog} onCancel={event => { event.preventDefault(); if (!saving) onClose(); }} className="dialog">
    <form onSubmit={submit}>
      <div className="dialog-heading"><div><h2>{issue ? 'Edit issue' : 'Create an issue'}</h2><p>Describe the problem and its current priority.</p></div><button type="button" aria-label="Close" className="icon-button" disabled={saving} onClick={onClose}><X size={20}/></button></div>
      {error && <div role="alert" className="error">{error}</div>}
      <label htmlFor="title">Title <span>*</span></label>
      <input id="title" name="title" value={form.title} onChange={change} maxLength={100} required autoFocus placeholder="e.g. API returns an unexpected error"/>
      <label htmlFor="description">Description <span>*</span></label>
      <textarea id="description" name="description" value={form.description} onChange={change} maxLength={1000} required rows={5} placeholder="Steps to reproduce, expected and actual behavior..."/>
      <div className="field-grid">
        <div><label htmlFor="priority">Priority</label><select id="priority" name="priority" value={form.priority} onChange={change}>{priorities.map(p => <option key={p}>{p}</option>)}</select></div>
        <div><label htmlFor="status">Status</label><select id="status" name="status" value={form.status} onChange={change}>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
      </div>
      <div className="dialog-actions"><button className="secondary" type="button" onClick={onClose} disabled={saving}>Cancel</button><button className="primary" disabled={saving}>{saving ? 'Saving…' : issue ? 'Save changes' : 'Create issue'}</button></div>
    </form>
  </dialog>;
}

export default function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [modal, setModal] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [view, setView] = useState('Dashboard');
  const requestVersion = useRef(0);

  async function refresh() {
    const version = ++requestVersion.current;
    setLoading(true); setError('');
    try {
      const data = await api.list();
      if (version === requestVersion.current) setIssues(data);
    } catch (err) {
      if (version === requestVersion.current) setError(err.message);
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }
  useEffect(() => { refresh(); return () => { requestVersion.current++; }; }, []);
  const stats = issueStats(issues);
  const filtered = filterIssues(issues, search, status, priority);
  const cards = [
    { label: 'Total issues', value: stats.total, icon: LayoutGrid, style: 'total', filter: 'All' },
    { label: 'Open', value: stats.open, icon: Circle, style: 'open', filter: 'Open' },
    { label: 'In progress', value: stats.progress, icon: Clock3, style: 'progress', filter: 'In Progress' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, style: 'resolved', filter: 'Resolved' }
  ];
  async function save(form) {
    const editing = modal.type === 'edit';
    const saved = editing ? await api.update(modal.issue._id, form) : await api.create(form);
    setIssues(previous => editing ? previous.map(item => item._id === saved._id ? saved : item) : [saved, ...previous]);
    setModal(null); setNotice(editing ? 'Issue updated.' : 'Issue created.');
  }
  async function remove(issue) {
    if (!window.confirm('Delete "' + issue.title + '"? This cannot be undone.')) return;
    setDeleting(true); setError(''); setNotice('');
    try { await api.remove(issue._id); setIssues(previous => previous.filter(i => i._id !== issue._id)); setNotice('Issue deleted.'); }
    catch (err) { setError(err.message); }
    finally { setDeleting(false); }
  }
  function navigate(next) { setView(next); setStatus('All'); setPriority('All'); setSearch(''); }
  const busy = loading || deleting;
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Bug size={23}/></span><div>DevTrack<small>Issue management</small></div></div>
      <nav aria-label="Main navigation">
        <button className={view === 'Dashboard' ? 'nav active' : 'nav'} onClick={() => navigate('Dashboard')}><LayoutGrid size={19}/> Dashboard</button>
        <button className={view === 'All issues' ? 'nav active' : 'nav'} onClick={() => navigate('All issues')}><List size={19}/> All issues</button>
      </nav>
      <div className="side-footer"><div className="workspace-icon">D</div><div>Developer workspace<small>Local project</small></div></div>
    </aside>
    <main>
      <header className="topbar"><span>Workspace <span className="slash">/</span> <strong>{view}</strong></span><button aria-label="Refresh issues" className="icon-button" disabled={busy} onClick={refresh}><RefreshCw size={18}/></button></header>
      <section className="content">
        <div className="heading"><div><h1>{view === 'Dashboard' ? 'Issue dashboard' : 'All issues'}</h1><p>Track, prioritize and resolve software issues in one place.</p></div><button className="primary" disabled={busy || !!error} onClick={() => {setNotice('');setModal({type:'create'});}}><Plus size={19}/> New issue</button></div>
        {view === 'Dashboard' && <div className="stats">{cards.map(({ label, value, icon: Icon, style, filter }) => <button className={'stat ' + (status === filter ? 'selected' : '')} key={label} onClick={() => setStatus(filter)} aria-pressed={status === filter}><div className="stat-top"><span className={'stat-icon ' + style}><Icon size={20}/></span><ArrowUpRight size={15}/></div><span className="stat-label">{label}</span><strong>{loading && issues.length === 0 ? '—' : value}</strong></button>)}</div>}
        {error && <div className="error" role="alert"><AlertTriangle size={18}/> <span>{error}</span><button className="secondary" disabled={busy} onClick={refresh}>Retry</button></div>}
        {notice && <div className="notice" role="status"><CheckCircle2 size={18}/> {notice}<button className="icon-button" aria-label="Dismiss message" onClick={() => setNotice('')}><X size={16}/></button></div>}
        <section className="panel">
          <div className="panel-title"><div><h2>Issue list</h2><p>{filtered.length} of {issues.length} issues</p></div><button className="text-button" onClick={() => { setSearch(''); setStatus('All'); setPriority('All'); }}>Clear filters</button></div>
          <div className="toolbar">
            <div className="search"><Search size={19}/><input aria-label="Search issues" placeholder="Search title or description…" value={search} onChange={e => setSearch(e.target.value)}/></div>
            <select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}><option value="All">All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}</select>
            <select aria-label="Filter by priority" value={priority} onChange={e => setPriority(e.target.value)}><option value="All">All priorities</option>{priorities.map(p => <option key={p}>{p}</option>)}</select>
          </div>
          {loading ? <div className="empty">Loading issues…</div> : !filtered.length ? <div className="empty"><div className="empty-icon"><Bug size={28}/></div><h3>{error ? 'Issues could not be loaded' : issues.length ? 'No matching issues' : 'No issues yet'}</h3><p>{error ? 'Retry after checking the API.' : issues.length ? 'Try changing your search or filters.' : 'Create your first issue to start tracking your work.'}</p>{!issues.length && !error && <button className="primary" onClick={() => setModal({type:'create'})}><Plus size={18}/> Create first issue</button>}</div> :
          <div className="table-scroll"><table><thead><tr><th>Issue</th><th>Priority</th><th>Status</th><th>Created</th><th className="action-cell">Actions</th></tr></thead><tbody>{filtered.map(i => <tr key={i._id}><td className="issue-cell"><strong>{i.title}</strong><p title={i.description}>{i.description}</p></td><td><span className={'pill priority ' + slug(i.priority)}>{i.priority}</span></td><td><span className={'pill status ' + slug(i.status)}><span className="dot"/>{i.status}</span></td><td className="date">{dateLabel(i.createdAt)}</td><td><div className="row-actions"><button className="icon-button" aria-label={'Edit ' + i.title} title="Edit" disabled={busy || !!error} onClick={() => {setNotice('');setModal({type:'edit',issue:i});}}><Pencil size={16}/></button><button className="icon-button danger" aria-label={'Delete ' + i.title} title="Delete" disabled={busy || !!error} onClick={() => remove(i)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>}
          <div className="panel-footer">Showing {filtered.length} {filtered.length === 1 ? 'issue' : 'issues'}</div>
        </section>
      </section>
    </main>
    {modal && <IssueDialog issue={modal.issue} onClose={() => setModal(null)} onSave={save}/>}
  </div>;
}
