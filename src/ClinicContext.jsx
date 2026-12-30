import { createContext, useContext, useState, useEffect } from "react";

const ClinicContext = createContext();

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function ClinicProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshAll = async () => {
    try {
      const [docRes, patRes, appRes, invRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/doctors`),
        fetch(`${API_BASE_URL}/api/patients`),
        fetch(`${API_BASE_URL}/api/appointments`),
        fetch(`${API_BASE_URL}/api/invoices`)
      ]);

      setDoctors(await docRes.json());
      setPatients(await patRes.json());
      setAppointments(await appRes.json());
      setInvoices(await invRes.json());
    } catch (err) {
      console.error("Backend connection error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  return (
    <ClinicContext.Provider
      value={{ doctors, patients, appointments, invoices, loading, refreshAll }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  return useContext(ClinicContext);
}
