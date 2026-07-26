const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  name: String,
  product: String,
  description: String,
  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Complaint", complaintSchema);