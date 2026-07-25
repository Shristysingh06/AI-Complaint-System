import { useSelector } from "react-redux";

export default function ComplaintDashboard() {

  const complaints = useSelector((state) => state.complaints.complaints);

  return (
    <div>
      <h2>Complaint Dashboard</h2>

      {complaints.length === 0 ? (
        <p>No Complaints Yet</p>
      ) : (
        complaints.map((item, index) => (
          <div key={index}>
            <p><b>Name:</b> {item.customerName}</p>
            <p><b>Description:</b> {item.description}</p>
            <p><b>Category:</b> {item.category}</p>
            <p><b>Priority:</b> {item.priority}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}