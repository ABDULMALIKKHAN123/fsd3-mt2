import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ['Total Reports', stats.total, 'All submitted reports', 'total'],
    ['Lost Items', stats.lost, 'Items reported lost', 'lost'],
    ['Found Items', stats.found, 'Items reported found', 'found'],
    ['Open Reports', stats.open, 'Awaiting resolution', 'open'],
    ['Returned Items', stats.returned, 'Successfully returned', 'returned'],
  ] : [];

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Campus Lost &amp; Found</h1>
          <p>Track lost belongings and help reunite items with their owners.</p>
        </div>
        <Link className="primary-button" to="/report">+ Report an Item</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      <div className="stats-grid">
        {cards.map(([title, value, subtitle, type]) => (
          <article className={`stat-card ${type}`} key={title}>
            <div className="stat-value">{value}</div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Dashboard;
