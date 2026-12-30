import { createContext, useContext, useState, useEffect } from "react";

const ClinicContext = createContext();

export default function ClinicProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshAll = async () => {
    try {
      const [docRes, patRes, appRes, invRes] = await Promise.all([
        fetch("http://localhost:8080/api/doctors"),
        fetch("http://localhost:8080/api/patients"),
        fetch("http://localhost:8080/api/appointments"),
        fetch("http://localhost:8080/api/invoices")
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
