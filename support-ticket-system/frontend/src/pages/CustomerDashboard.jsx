import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const CustomerDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchTickets = async () => {
    try {
      const { data } = await api.get('/tickets/my');
      setTickets(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch tickets.');
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/tickets', { title, description });
      setTitle('');
      setDescription('');
      setSuccess('Ticket created successfully!');
      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create ticket.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return 'badge badge--open';
      case 'IN_PROGRESS': return 'badge badge--progress';
      case 'RESOLVED': return 'badge badge--resolved';
      case 'CLOSED': return 'badge badge--closed';
      default: return 'badge badge--closed';
    }
  };

  return (
    <section className="dashboard">
      <header className="dashboard__header">
        <h1>Customer Dashboard</h1>
      </header>

      <div className="customer-layout">
        <aside className="panel">
          <h2 className="panel__title">Create New Ticket</h2>
          {error && <div className="alert alert--error">{error}</div>}
          {success && <div className="alert alert--success">{success}</div>}

          <form onSubmit={handleSubmit} className="field-grid">
            <label className="field-label">Title</label>
            <input
              type="text"
              required
              className="field-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="field-label">Description</label>
            <textarea
              required
              rows={5}
              className="field-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit" disabled={loading} className="btn btn--primary btn--full">
              {loading ? 'Creating...' : 'Submit Ticket'}
            </button>
          </form>
        </aside>

        <div className="panel panel--wide">
          <div className="panel__head-row">
            <h3 className="panel__title">My Tickets</h3>
          </div>
          {tickets.length === 0 ? (
            <div className="empty-state">No tickets found.</div>
          ) : (
            <ul className="ticket-list">
              {tickets.map((ticket) => (
                <li key={ticket._id} className="ticket-item">
                  <div className="ticket-item__head">
                    <div>
                      <h4 className="ticket-item__title">{ticket.title}</h4>
                      <p className="ticket-item__desc">{ticket.description}</p>
                    </div>
                    <span className={getStatusColor(ticket.status)}>{ticket.status}</span>
                  </div>

                  <div className="ticket-item__meta">
                    <p>Created: {new Date(ticket.createdAt).toLocaleString()}</p>
                    <p>
                      Agent: {ticket.assignedAgentId?.name || 'Unassigned'}
                      {ticket.isReassigned && ' (Reassigned)'}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default CustomerDashboard;
