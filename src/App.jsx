import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ClinicProvider, { useClinic } from "./ClinicContext";
import DoctorsPatients from "./DoctorsPatients";
import AppointmentsQueue from "./AppointmentsQueue";
import BillingInvoices from "./BillingInvoices";
import "./App.css";

function DashboardLayout() {
  const { doctors, patients, appointments, invoices } = useClinic();

  const activeQueue = appointments.filter((a) => a.status !== "COMPLETED").length;
  const paidRevenue = invoices
    .filter((i) => i.paymentStatus === "PAID")
    .reduce((sum, i) => sum + Number(i.amount || 0), 0);

  return (
    <div className="app-shell">
      <nav className="navbar">
        <h1>Clinic & Queue Manager</h1>
        <div className="tabs">
          <NavLink to="/" end className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
            Doctors & Patients
          </NavLink>
          <NavLink to="/appointments" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
            Appointments & Queue
          </NavLink>
          <NavLink to="/billing" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
            Billing & Invoices
          </NavLink>
          <NavLink to="/queue-tv" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
            Waiting Room TV
          </NavLink>
        </div>
      </nav>

      <div className="container">
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Registered Doctors</div>
            <div className="kpi-value">{doctors.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Total Patients</div>
            <div className="kpi-value">{patients.length}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Waiting in Queue</div>
            <div className="kpi-value">{activeQueue}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Collected Revenue</div>
            <div className="kpi-value">NPR {paidRevenue}</div>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<DoctorsPatients />} />
          <Route path="/appointments" element={<AppointmentsQueue />} />
          <Route path="/billing" element={<BillingInvoices />} />
          <Route path="/queue-tv" element={<QueueTvScreen />} />
        </Routes>
      </div>
    </div>
  );
}

function QueueTvScreen() {
  const { appointments } = useClinic();
  const waiting = appointments.filter((a) => a.status !== "COMPLETED");

  return (
    <div className="card">
      <h2>Live Waiting Room Token Display</h2>
      {waiting.length === 0 ? (
        <p>No patients currently waiting in queue.</p>
      ) : (
        <div className="tv-grid">
          {waiting.map((app) => (
            <div key={app.id} className="tv-card">
              <div>TOKEN NUMBER</div>
              <div className="tv-token">#{app.tokenNumber}</div>
              <strong>{app.patient?.fullName}</strong>
              <p className="tv-doc">{app.doctor?.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ClinicProvider>
      <BrowserRouter>
        <DashboardLayout />
      </BrowserRouter>
    </ClinicProvider>
  );
}
