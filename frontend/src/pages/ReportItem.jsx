import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (item) => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      await createItem(item);
      setSuccess('Item report submitted successfully.');
      setTimeout(() => navigate('/browse'), 700);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <div className="page-heading compact">
        <div>
          <p className="eyebrow">New Report</p>
          <h1>Report an item</h1>
        </div>
      </div>
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </main>
  );
}

export default ReportItem;
