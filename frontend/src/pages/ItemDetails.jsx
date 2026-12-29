import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItem, updateItem } from '../services/item.service';

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      setItem(await updateItem(id, { status }));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this item report?')) return;
    try {
      await deleteItem(id);
      navigate('/browse');
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <main className="page"><div className="alert error">{error}</div></main>;
  if (!item) return <main className="page"><div className="empty-state">Loading item...</div></main>;

  return (
    <main className="page">
      <button className="back-button" onClick={() => navigate('/browse')}>← Back to items</button>
      <article className="details-card">
        <div className="details-header">
          <div>
            <p className="eyebrow">{item.category}</p>
            <h1>{item.itemName}</h1>
          </div>
          <StatusBadge status={item.status} />
        </div>
        <p className="details-description">{item.description}</p>
        <div className="detail-grid">
          <div><span>Report type</span><strong>{item.reportType}</strong></div>
          <div><span>Location</span><strong>{item.location}</strong></div>
          <div><span>Report date</span><strong>{new Date(item.reportDate).toLocaleDateString()}</strong></div>
          <div><span>Student</span><strong>{item.studentName}</strong></div>
          <div><span>Roll number</span><strong>{item.rollNumber}</strong></div>
          <div><span>Contact email</span><strong>{item.contactEmail}</strong></div>
        </div>
        <div className="status-actions">
          <h3>Update status</h3>
          <div>
            {['Open', 'Claimed', 'Returned'].map((status) => (
              <button
                key={status}
                className={item.status === status ? 'status-option active' : 'status-option'}
                onClick={() => changeStatus(status)}
              >
                {status}
              </button>
            ))}
            <button className="danger-button" onClick={handleDelete}>Delete Report</button>
          </div>
        </div>
      </article>
    </main>
  );
}

export default ItemDetails;
