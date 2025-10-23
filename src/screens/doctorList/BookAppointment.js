import React, { useState, useEffect } from "react";
import "./bookappointment.css";

const BookAppointment = ({ onClose, doctor }) => {
  const [appointmentData, setAppointmentData] = useState({
    appointmentDate: "",
    timeSlot: "",
    medicalHistory: "",
    symptoms: ""
  });

  const handleSubmit = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");

      const response = await fetch("http://localhost:8080/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          doctorId: doctor.id,
          appointmentDate: appointmentData.appointmentDate,
          timeSlot: appointmentData.timeSlot,
          medicalHistory: appointmentData.medicalHistory,
          symptoms: appointmentData.symptoms
        })
      });

      if (response.ok) {
        console.log("Appointment booked successfully!");
        onClose();
        window.location.href = "/";
      } else {
        const errorData = await response.json();
        console.error("Failed to book appointment:", errorData.message);
        alert(`Failed to book appointment: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("An unexpected error occurred. Please try again later.");
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setAppointmentData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="book-appointment-overlay">
      <div className="book-appointment-modal">
        <div className="modal-header">
          <h2>Book an Appointment</h2>
          <button onClick={onClose} className="close-button">X</button>
        </div>
        <div className="modal-content">
          <label htmlFor="doctorName">Doctor's Name</label>
          <input
            id="doctorName"
            type="text"
            value={`${doctor.firstName} ${doctor.lastName || ""}`}
            disabled
          />

          <label htmlFor="appointmentDate">Appointment Date</label>
          <input
            id="appointmentDate"
            type="date"
            name="appointmentDate"
            value={appointmentData.appointmentDate}
            onChange={handleInputChange}
          />

          <label htmlFor="timeSlot">Time Slot</label>
          <input
            id="timeSlot"
            type="time"
            name="timeSlot"
            value={appointmentData.timeSlot}
            onChange={handleInputChange}
          />

          <label htmlFor="medicalHistory">Medical History</label>
          <textarea
            id="medicalHistory"
            rows={4}
            name="medicalHistory"
            value={appointmentData.medicalHistory}
            onChange={handleInputChange}
          ></textarea>

          <label htmlFor="symptoms">Symptoms</label>
          <textarea
            id="symptoms"
            rows={4}
            name="symptoms"
            value={appointmentData.symptoms}
            onChange={handleInputChange}
          ></textarea>

          <button
            type="submit"
            className="book-appointment-button"
            onClick={handleSubmit}
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
