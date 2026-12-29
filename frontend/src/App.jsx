import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/browse" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
        </Routes>
        <footer>
          <span>Campus Lost &amp; Found Portal</span>
          <span>Roll Number: 2500320100024 &nbsp;|&nbsp; Name: Abdul Malik Khan</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
