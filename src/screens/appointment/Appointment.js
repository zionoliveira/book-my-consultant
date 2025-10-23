import React, { useState } from "react";
import "./appointment.css";
import RateAppointment from "./RateAppointment";

const Appointment = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);

  const appointments = [
    { id: 1, doctorName: "Dr. Alexis", date: "2023-03-25", symptoms: "Cough", medicalHistory: "NA" },
    { id: 2, doctorName: "Dr. Hermione Kelley", date: "2023-03-20", symptoms: "Fever", medicalHistory: "Asthma" },
    { id: 3, doctorName: "Dr. Ocean Garner", date: "2023-03-22", symptoms: "", medicalHistory: "Diabetes" },
  ];

  const handleRateAppointment = (id) => {
    setSelectedAppointmentId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAppointmentId(null);
  };

  return (
    <div className="appointment-container">
      <h3 className="appointment-title">APPOINTMENT</h3>

      {appointments.map((appointment) => (
        <div key={appointment.id} className="appointment-item">
          <h3>Doctor's Name: {appointment.doctorName}</h3>
          <h5>Appointment Date: {appointment.date}</h5>
          <h5>Symptoms: {appointment.symptoms || "NA"}</h5>
          <h5>Previous Medical History: {appointment.medicalHistory || "NA"}</h5>
          <button
            className="appointment-button"
            onClick={() => handleRateAppointment(appointment.id)}
          >
            RATE APPOINTMENT
          </button>
        </div>
      ))}

      {/* Show Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <RateAppointment appointmentId={selectedAppointmentId} onClose={handleCloseModal} />
            <button className="close-button" onClick={handleCloseModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointment;
