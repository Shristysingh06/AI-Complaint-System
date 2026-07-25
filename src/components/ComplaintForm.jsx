import { useState } from "react";
import { useDispatch } from "react-redux";
import { addComplaint } from "../redux/complaintSlice";

export default function ComplaintForm() {

  const dispatch = useDispatch();

  const [customerName, setCustomerName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {

    const newComplaint = {
      customerName,
      description,
      category: "General",
      priority: "Low"
    };

    dispatch(addComplaint(newComplaint));

    setCustomerName("");
    setDescription("");
  };

  return (
    <div>
      <h2>Customer Complaint Form</h2>

      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Complaint Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit Complaint
      </button>
    </div>
  );
}