import { ArrowUpRight, MoreHorizontal, Trash2 } from 'lucide-react';
const statusClass = value => value.toLowerCase().replace(' ', '-');
export default function TicketTable({ tickets, onStatus, onEdit, onDelete }) {
  if (!tickets.length) return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No tickets found</h3><p>Try changing your filters or create a new support ticket.</p></div>;
  return <div className="table-wrap"><table><thead><tr><th>ISSUE</th><th>CATEGORY</th><th>PRIORITY</th><th>STATUS</th><th>CREATED</th><th/></tr></thead><tbody>{tickets.map(ticket=><tr key={ticket._id}>
    <td><button className="issue-button" onClick={()=>onEdit(ticket)}>{ticket.title}<span>#{ticket._id.slice(-6).toUpperCase()} · {ticket.requester || 'Employee'}</span></button></td>
    <td><span className="category-label">{ticket.category}</span></td><td><span className={`priority priority-${ticket.priority.toLowerCase()}`}><i/> {ticket.priority}</span></td>
    <td><select aria-label={`Status for ${ticket.title}`} className={`status-select status-${statusClass(ticket.status)}`} value={ticket.status} onChange={e=>onStatus(ticket._id,e.target.value)}>{['Open','In Progress','Resolved'].map(s=><option key={s}>{s}</option>)}</select></td>
    <td className="date-cell">{new Date(ticket.createdAt).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}</td>
    <td><div className="row-actions"><button title="Edit ticket" onClick={()=>onEdit(ticket)}><ArrowUpRight size={16}/></button><button title="Delete ticket" onClick={()=>onDelete(ticket)}><Trash2 size={15}/></button></div></td>
  </tr>)}</tbody></table></div>;
}
