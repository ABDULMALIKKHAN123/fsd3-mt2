import { useEffect, useState } from 'react';
import ItemList from '../components/ItemList';
import { deleteItem, getItems } from '../services/item.service';

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const loadItems = async () => {
    try {
      setError('');
      setItems(await getItems({ search, reportType, category }));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadItems();
  }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item report?')) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <div className="page-heading compact">
        <div>
          <p className="eyebrow">Browse</p>
          <h1>Item reports</h1>
        </div>
      </div>
      {error && <div className="alert error">{error}</div>}
      <div className="filters">
        <input
          type="search"
          placeholder="Search by item name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={reportType} onChange={(event) => setReportType(event.target.value)}>
          <option value="">All types</option>
          <option>Lost</option>
          <option>Found</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          <option>Electronics</option>
          <option>ID Card</option>
          <option>Books</option>
          <option>Bags</option>
          <option>Accessories</option>
          <option>Other</option>
        </select>
      </div>
      <ItemList items={items} onDelete={handleDelete} />
    </main>
  );
}

export default BrowseItems;
