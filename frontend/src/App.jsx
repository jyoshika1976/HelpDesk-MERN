
import { useEffect, useState } from "react";
import api from "./api";

const emptyForm = {
  title: "",
  description: "",
  category: "Technical",
  priority: "Medium",
  status: "Open"
};

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    if (token) {
      loadUser();
      loadTickets();
    }
  }, [token]);

  async function loadUser() {
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user || response.data);
    } catch {
      logout();
    }
  }

  async function loadTickets() {
    try {
      setLoading(true);
      const response = await api.get("/tickets");
      setTickets(
        Array.isArray(response.data)
          ? response.data
          : response.data.tickets || []
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tickets.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    setError("");

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? authForm
        : {
            email: authForm.email,
            password: authForm.password
          };

      const response = await api.post(endpoint, payload);
      const newToken = response.data.token;

      if (!newToken) {
        throw new Error("Authentication token was not returned.");
      }

      localStorage.setItem("token", newToken);
      setToken(newToken);
      setUser(response.data.user || null);
      setAuthForm({ name: "", email: "", password: "" });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Authentication failed."
      );
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setTickets([]);
  }

  async function handleTicketSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await api.patch(`/tickets/${editingId}`, form);
      } else {
        await api.post("/tickets", form);
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save ticket.");
    }
  }

  function editTicket(ticket) {
    setEditingId(ticket._id);
    setForm({
      title: ticket.title,
      description: ticket.description,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteTicket(id) {
    if (!window.confirm("Are you sure you want to delete this ticket?")) {
      return;
    }

    try {
      await api.delete(`/tickets/${id}`);
      await loadTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete ticket.");
    }
  }

  async function updateStatus(id, status) {
    try {
      await api.patch(`/tickets/${id}`, { status });
      await loadTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status.");
    }
  }

  const visibleTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.description?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openCount = tickets.filter(t => t.status === "Open").length;
  const progressCount = tickets.filter(
    t => t.status === "In Progress"
  ).length;
  const resolvedCount = tickets.filter(
    t => t.status === "Resolved"
  ).length;

  if (!token || !user) {
    return (
      <div className="auth-page">
        <form className="auth-card" onSubmit={handleAuth}>
          <h1>HelpDesk</h1>
          <p className="subtitle">Customer Support Ticket Management</p>

          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

          {isRegister && (
            <input
              placeholder="Full Name"
              value={authForm.name}
              onChange={e =>
                setAuthForm({ ...authForm, name: e.target.value })
              }
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={authForm.email}
            onChange={e =>
              setAuthForm({ ...authForm, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={authForm.password}
            onChange={e =>
              setAuthForm({ ...authForm, password: e.target.value })
            }
            minLength="6"
            required
          />

          {error && <p className="error">{error}</p>}

          <button className="primary-btn" type="submit">
            {isRegister ? "Register" : "Login"}
          </button>

          <p className="switch-text">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <div>
          <h2>HelpDesk</h2>
          <span>Support Management System</span>
        </div>

        <div className="user-area">
          <span>Welcome, {user.name || user.email}</span>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        <section className="page-heading">
          <div>
            <h1>Dashboard</h1>
            <p>Manage and track your support tickets.</p>
          </div>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="stats">
          <div className="stat-card">
            <span>Total Tickets</span>
            <h2>{tickets.length}</h2>
          </div>
          <div className="stat-card">
            <span>Open</span>
            <h2>{openCount}</h2>
          </div>
          <div className="stat-card">
            <span>In Progress</span>
            <h2>{progressCount}</h2>
          </div>
          <div className="stat-card">
            <span>Resolved</span>
            <h2>{resolvedCount}</h2>
          </div>
        </section>

        <section className="ticket-form-card">
          <h2>{editingId ? "Edit Ticket" : "Create New Ticket"}</h2>

          <form onSubmit={handleTicketSubmit}>
            <input
              placeholder="Ticket Title"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <textarea
              placeholder="Describe your issue..."
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />

            <div className="form-row">
              <select
                value={form.category}
                onChange={e =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                <option value="Technical">Technical</option>
                <option value="Billing">Billing</option>
                <option value="Account">Account</option>
                <option value="Other">Other</option>
              </select>

              <select
                value={form.priority}
                onChange={e =>
                  setForm({ ...form, priority: e.target.value })
                }
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              {editingId && (
                <select
                  value={form.status}
                  onChange={e =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              )}
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                {editingId ? "Update Ticket" : "Create Ticket"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="tickets-section">
          <div className="ticket-heading">
            <h2>Support Tickets</h2>

            <div className="filters">
              <input
                placeholder="Search tickets..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p>Loading tickets...</p>
          ) : visibleTickets.length === 0 ? (
            <p className="empty">No tickets found. Create your first ticket!</p>
          ) : (
            <div className="ticket-list">
              {visibleTickets.map(ticket => (
                <article className="ticket-card" key={ticket._id}>
                  <div className="ticket-top">
                    <div>
                      <h3>{ticket.title}</h3>
                      <p>{ticket.description}</p>
                    </div>

                    <span className={`status ${ticket.status.replace(" ", "-").toLowerCase()}`}>
                      {ticket.status}
                    </span>
                  </div>

                  <div className="ticket-details">
                    <span>Category: {ticket.category}</span>
                    <span className={`priority ${ticket.priority.toLowerCase()}`}>
                      Priority: {ticket.priority}
                    </span>
                  </div>

                  <div className="ticket-actions">
                    <select
                      value={ticket.status}
                      onChange={e =>
                        updateStatus(ticket._id, e.target.value)
                      }
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>

                    <button
                      className="edit-btn"
                      onClick={() => editTicket(ticket)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTicket(ticket._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
