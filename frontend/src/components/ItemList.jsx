import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ItemList({ items, onDelete }) {
  const navigate = useNavigate();

  if (!items.length) {
    return <div className="empty-state">No item reports found.</div>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-header">
            <span className={`type-chip ${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p className="item-description">{item.description}</p>
          <div className="item-meta">
            <span>{item.category}</span>
            <span>{item.location}</span>
          </div>
          <div className="card-actions">
            <button className="secondary-button" onClick={() => navigate(`/items/${item._id}`)}>View Details</button>
            <button className="danger-button" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
