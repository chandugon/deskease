import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const initial = { title: '', description: '', category: 'Software', priority: 'Medium', requester: '' };
export default function TicketModal({ onClose, onSave, ticket }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  useEffect(() => { if (ticket) setForm({ title: ticket.title, description: ticket.description, category: ticket.category, priority: ticket.priority, requester: ticket.requester || '' }); }, [ticket]);
  const change = (event) => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  async function submit(event) {
    event.preventDefault(); setError('');
    if (form.title.trim().length < 3) return setError('Title must contain at least 3 characters.');
    if (form.description.trim().length < 10) return setError('Description must contain at least 10 characters.');
    try { await onSave({ ...form, title: form.title.trim(), description: form.description.trim(), ...(ticket ? {} : { status: 'Open' }) }); onClose(); }
    catch (err) { setError(err.message); }
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-head"><div><span className="eyebrow">TICKET DETAILS</span><h2 id="modal-title">{ticket ? 'Update ticket' : 'Create a ticket'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <form onSubmit={submit} className="ticket-form">
        <label>Issue title<input name="title" value={form.title} onChange={change} placeholder="e.g. Unable to connect to Wi-Fi" maxLength="100" required/></label>
        <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Explain what happened and what you were trying to do..." rows="4" maxLength="1000" required/></label>
        <div className="form-grid"><label>Category<select name="category" value={form.category} onChange={change}>{['Hardware','Software','Network','Account Access','Other'].map(v=><option key={v}>{v}</option>)}</select></label><label>Priority<select name="priority" value={form.priority} onChange={change}>{['Low','Medium','High'].map(v=><option key={v}>{v}</option>)}</select></label></div>
        <label>Requested by<input name="requester" value={form.requester} onChange={change} placeholder="Your name (optional)" maxLength="80"/></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions"><button type="button" className="button button-light" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{ticket ? 'Save changes' : 'Submit ticket'}</button></div>
      </form>
    </section>
  </div>;
}
