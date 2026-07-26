import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    complaints: []
};

const complaintSlice = createSlice({
    name: "complaints",
    initialState,
    reducers: {

        addComplaint: (state, action) => {
            state.complaints.push(action.payload);
        },

        setComplaints: (state, action) => {
            state.complaints = action.payload;
        }

    }
});

export const {
    addComplaint,
    setComplaints
} = complaintSlice.actions;

export default complaintSlice.reducer;