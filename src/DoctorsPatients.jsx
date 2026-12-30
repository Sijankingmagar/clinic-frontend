import { useState } from "react";
import { useClinic, API_BASE_URL } from "./ClinicContext";

export default function DoctorsPatients() {
  const { doctors, patients, refreshAll } = useClinic();

  const [docName, setDocName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [consultationFee, setConsultationFee] = useState("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE_URL}/api/doctors`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: docName, specialization, consultationFee })
    });
    setDocName("");
    setSpecialization("");
    setConsultationFee("");
    refreshAll();
  };

  const handleAddPatient = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE_URL}/api/patients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, phone, age, gender })
    });
    setFullName("");
    setPhone("");
    setAge("");
    refreshAll();
  };

  return (
    <div className="grid-2">
      <div className="card">
        <h2>Register Doctor</h2>
        <form className="form-row" onSubmit={handleAddDoctor}>
          <input
            type="text"
            placeholder="Full Name"
            value={docName}
            onChange={(e) => setDocName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Department"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Consultation Fee (NPR)"
            value={consultationFee}
            onChange={(e) => setConsultationFee(e.target.value)}
            required
          />
          <button className="primary-btn" type="submit">Add Doctor</button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>NPR {doc.consultationFee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Register Patient</h2>
        <form className="form-row" onSubmit={handleAddPatient}>
          <input
            type="text"
            placeholder="Patient Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <button className="primary-btn" type="submit">Add Patient</button>
        </form>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Age / Gender</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.fullName}</td>
                <td>{p.phone}</td>
                <td>{p.age} ({p.gender})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
