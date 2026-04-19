import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const AgentDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalItems: 0,
    totalPages: 1,
  });
  const [agents, setAgents] = useState([]);
  const [viewAll, setViewAll] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchTickets = useCallback(async (pageToLoad = 1) => {
    setLoading(true);
    setError('');
    try {
      const endpoint = viewAll ? '/tickets/all' : '/tickets';
      const params = {
        page: pageToLoad,
        limit: pagination.limit,
        sortBy: 'createdAt',
        sortOrder,
      };

      if (search.trim()) {
        params.search = search.trim();
      }

      if (status) {
        params.status = status;
      }

      const { data } = await api.get(endpoint, { params });
      setTickets(data.items || []);
      setPagination(data.pagination || { page: 1, limit: 10, totalItems: 0, totalPages: 1 });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch tickets.');
    } finally {
      setLoading(false);
    }
  }, [viewAll, pagination.limit, search, status, sortOrder]);

  const fetchAgents = async () => {
    try {
      const { data } = await api.get('/auth/agents');
      setAgents(data);
    } catch (err) {
      console.error('Failed to fetch agents:', err);
    }
  };

  useEffect(() => {
    fetchTickets(1);
    fetchAgents();
  }, [fetchTickets]);

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await api.patch(`/tickets/${ticketId}/status`, { status: newStatus });
      setSuccess('Status updated successfully!');
      fetchTickets(pagination.page);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleReassign = async (ticketId, targetAgentId) => {
    if (!targetAgentId) return;
    try {
      await api.patch(`/tickets/${ticketId}/reassign`, { toAgentId: targetAgentId });
      setSuccess('Ticket reassigned successfully!');
      fetchTickets(pagination.page);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reassign ticket.');
      setTimeout(() => setError(''), 3000);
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
      <header className="dashboard__header dashboard__header--split">
        <h1>Agent Dashboard</h1>
        <div className="toggle-group">
          <button
            onClick={() => setViewAll(false)}
            className={`toggle-group__btn ${!viewAll ? 'is-active' : ''}`}
          >
            My Assigned Tickets
          </button>
          <button
            onClick={() => setViewAll(true)}
            className={`toggle-group__btn ${viewAll ? 'is-active' : ''}`}
          >
            All Tickets
          </button>
        </div>
      </header>

      {error && <div className="alert alert--error">{error}</div>}
      {success && <div className="alert alert--success">{success}</div>}

      <div className="panel panel--wide">
        <div className="toolbar">
          <input
            className="field-input"
            placeholder="Search title/description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="field-input" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
          <select className="field-input" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
          <span className="panel__meta">Total: {pagination.totalItems}</span>
        </div>

        {loading ? (
          <div className="empty-state">Loading tickets...</div>
        ) : tickets.length === 0 ? (
          <div className="empty-state">
            {viewAll ? 'No tickets found in the system.' : 'You have no assigned tickets.'}
          </div>
        ) : (
          <ul className="ticket-list">
            {tickets.map((ticket) => (
              <li key={ticket._id} className="ticket-item">
                <div className="ticket-item__head">
                  <div>
                    <div className="ticket-item__head-inline">
                      <h4 className="ticket-item__title">{ticket.title}</h4>
                      <span className={getStatusColor(ticket.status)}>{ticket.status}</span>
                    </div>
                    <p className="ticket-item__desc">{ticket.description}</p>
                    <div className="ticket-item__meta ticket-item__meta--stack">
                      <span><strong>Customer:</strong> {ticket.customerId?.name} ({ticket.customerId?.email})</span>
                      <span><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</span>
                      <span>
                        <strong>Assigned Agent:</strong> {ticket.assignedAgentId ? ticket.assignedAgentId.name : 'Unassigned'}
                        {ticket.isReassigned && <span className="ticket-flag">(Reassigned)</span>}
                      </span>
                    </div>
                  </div>

                  <div className="ticket-actions">
                    <div className="field-inline">
                      <label className="field-label">Status</label>
                      <select
                        value={ticket.status}
                        onChange={(e) => handleStatusChange(ticket._id, e.target.value)}
                        className="field-input"
                      >
                        <option value="OPEN">OPEN</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="RESOLVED">RESOLVED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                    </div>

                    <div className="field-inline">
                      <label className="field-label">Reassign To</label>
                      <select
                        value=""
                        onChange={(e) => handleReassign(ticket._id, e.target.value)}
                        disabled={ticket.isReassigned}
                        className="field-input"
                      >
                        <option value="" disabled>{ticket.isReassigned ? 'Reassigned' : 'Select Agent...'}</option>
                        {agents
                          .filter(a => ticket.assignedAgentId?._id !== a._id)
                          .map((agent) => (
                          <option key={agent._id} value={agent._id}>
                            {agent.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="pagination-row">
          <button
            className="btn btn--ghost btn--small"
            disabled={pagination.page <= 1 || loading}
            onClick={() => fetchTickets(pagination.page - 1)}
          >
            Previous
          </button>
          <span className="pagination-text">Page {pagination.page} of {pagination.totalPages}</span>
          <button
            className="btn btn--ghost btn--small"
            disabled={pagination.page >= pagination.totalPages || loading}
            onClick={() => fetchTickets(pagination.page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default AgentDashboard;
