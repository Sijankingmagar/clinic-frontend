import { useClinic } from "./ClinicContext";

export default function BillingInvoices() {
  const { invoices, refreshAll } = useClinic();

  const handleMarkPaid = async (id) => {
    await fetch(`http://localhost:8080/api/invoices/${id}/pay`, {
      method: "PUT"
    });
    refreshAll();
  };

  return (
    <div className="card">
      <h2>Billing & Invoices</h2>
      <table>
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Consultation Fee</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td><span className="token-badge">INV-{inv.id}</span></td>
              <td>{inv.appointment?.patient?.fullName}</td>
              <td>{inv.appointment?.doctor?.name}</td>
              <td>NPR {inv.amount}</td>
              <td>
                <span className={`status-pill ${inv.paymentStatus === "PAID" ? "status-completed" : "status-waiting"}`}>
                  {inv.paymentStatus}
                </span>
              </td>
              <td>
                {inv.paymentStatus !== "PAID" && (
                  <button className="action-btn" onClick={() => handleMarkPaid(inv.id)}>
                    Mark Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
