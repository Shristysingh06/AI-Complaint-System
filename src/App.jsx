import ComplaintForm from "./components/ComplaintForm";
import ComplaintDashboard from "./components/ComplaintDashboard";

export default function App() {
  return (
    <div>
      <h1>AI Complaint Management System</h1>
      <ComplaintForm />
      <ComplaintDashboard />
    </div>
  );
}