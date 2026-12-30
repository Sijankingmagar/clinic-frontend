import { useState } from "react";
import { useClinic, API_BASE_URL } from "./ClinicContext";

export default function AppointmentsQueue() {
  const { doctors, patients, appointments, refreshAll } = useClinic();

  const [doctorId, setDoctorId] = useState("");
  const [patientId, setPatientId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const res = await fetch(`${API_BASE_URL}/api/appointments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctor: { id: Number(doctorId) },
        patient: { id: Number(patientId) },
        appointmentDate: appointmentDate,
        timeSlot: timeSlot.length === 5 ? `${timeSlot}:00` : timeSlot
      })
    });

    if (!res.ok) {
      setErrorMsg("Doctor is already booked for this date and time slot!");
      return;
    }

    setDoctorId("");
    setPatientId("");
    setAppointmentDate("");
    setTimeSlot("");
    refreshAll();
  };

  const handleCompleteVisit = async (id) => {
    await fetch(`${API_BASE_URL}/api/appointments/${id}/status?status=COMPLETED`, {
      method: "PUT"
    });
    refreshAll();
  };

  return (
    <div className="grid-2">
      <div className="card">
        <h2>Book Appointment</h2>
        {errorMsg && <div className="error-banner">{errorMsg}</div>}

        <form className="form-row" onSubmit={handleBookAppointment}>
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.specialization})
              </option>
            ))}
          </select>

          <select value={patientId} onChange={(e) => setPatientId(e.target.value)} required>
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} ({p.phone})
              </option>
            ))}
          </select>

          <input
            type="date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
            required
          />

          <input
            type="time"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
          />

          <button className="primary-btn" type="submit">
            Book & Generate Token
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Live Patient Queue</h2>
        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((app) => (
              <tr key={app.id}>
                <td><span className="token-badge">#{app.tokenNumber}</span></td>
                <td>{app.patient?.fullName}</td>
                <td>{app.doctor?.name}</td>
                <td>
                  {app.appointmentDate} <br />
                  <small>{app.timeSlot}</small>
                </td>
                <td>
                  <span className={`status-pill ${app.status === "COMPLETED" ? "status-completed" : "status-waiting"}`}>
                    {app.status}
                  </span>
                </td>
                <td>
                  {app.status !== "COMPLETED" && (
                    <button className="action-btn" onClick={() => handleCompleteVisit(app.id)}>
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
