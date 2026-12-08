import { Link } from 'react-router-dom';
import { Car, Compass, MapPin, Package, Plus, ArrowRight, Settings } from 'lucide-react';
import { useData } from '../context/DataContext';
import { servicesData } from '../data/servicesData';
import './Admin.css';

export default function AdminDashboard() {
  const { fleets = [], tours = [], destinations = [] } = useData();

  return (
    <div className="admin-dashboard">
      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(212, 160, 23, 0.14)', color: '#D4A017' }}>
            <Car size={22} />
          </div>
          <div className="stat-info">
            <span className="stat-label">ACTIVE VEHICLES</span>
            <h3 className="stat-value">{fleets.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(6, 40, 61, 0.1)', color: '#06283D' }}>
            <Compass size={22} />
          </div>
          <div className="stat-info">
            <span className="stat-label">TOUR PACKAGES</span>
            <h3 className="stat-value">{tours.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
            <MapPin size={22} />
          </div>
          <div className="stat-info">
            <span className="stat-label">DESTINATIONS</span>
            <h3 className="stat-value">{destinations.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(55, 123, 159, 0.12)', color: '#377B9F' }}>
            <Package size={22} />
          </div>
          <div className="stat-info">
            <span className="stat-label">TRAVEL SERVICES</span>
            <h3 className="stat-value">{servicesData.length}</h3>
          </div>
        </div>
      </div>

      {/* Quick Actions & Management */}
      <div className="admin-card" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <h2>Quick Actions &amp; Management</h2>
        </div>
        <div className="quick-actions-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', padding: '1rem 0 0.25rem' }}>
          <Link to="/admin/fleets" className="btn-primary-admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Plus size={16} /> Manage Fleets ({fleets.length})
          </Link>
          <Link to="/admin/tours" className="btn-primary-admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Plus size={16} /> Manage Tours ({tours.length})
          </Link>
          <Link to="/admin/destinations" className="btn-primary-admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Plus size={16} /> Manage Destinations ({destinations.length})
          </Link>
          <Link to="/admin/settings" className="btn-secondary-admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#06283D' }}>
            <Settings size={16} /> Settings &amp; Auth
          </Link>
        </div>
      </div>

      {/* Overview Tables */}
      <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
        <div className="admin-card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Active Fleet Overview</h2>
            <Link to="/admin/fleets" className="view-all-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#D4A017', fontWeight: 600, fontSize: '0.85rem' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>VEHICLE</th>
                  <th>CATEGORY</th>
                  <th>CAPACITY</th>
                </tr>
              </thead>
              <tbody>
                {fleets.slice(0, 5).map((v, idx) => (
                  <tr key={v.id || v.slug || idx}>
                    <td>{v.name || v.title || 'Vehicle'}</td>
                    <td>{v.category || 'AC Vehicle'}</td>
                    <td>{v.passengers || v.capacity || '4+'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Tour Packages Overview</h2>
            <Link to="/admin/tours" className="view-all-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#D4A017', fontWeight: 600, fontSize: '0.85rem' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>PACKAGE</th>
                  <th>DURATION</th>
                  <th>PRICE</th>
                </tr>
              </thead>
              <tbody>
                {tours.slice(0, 5).map((t, idx) => {
                  const title = Array.isArray(t) ? t[0] : (t.name || t.title);
                  const duration = Array.isArray(t) ? t[1] : t.duration;
                  const price = Array.isArray(t) ? t[3] : t.price;
                  return (
                    <tr key={(Array.isArray(t) ? t[5] : t.id) || idx}>
                      <td>{title || 'Tour Package'}</td>
                      <td>{duration || 'Flexible'}</td>
                      <td>{price || 'Quote'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
