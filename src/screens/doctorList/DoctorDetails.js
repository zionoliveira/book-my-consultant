import React from "react";
import "./doctordetails.css";

const DoctorDetails = ({ doctor, onClose }) => {
  return (
    <div className="doctor-details-overlay">
      <div className="doctor-details-container">
        <div className="modal-header">
          <h1>Doctor Details</h1>
          <button className="close-button" onClick={onClose}>X</button>
        </div>
        <div className="doctor-details-content">
          <h3>Dr. {doctor.firstName} {doctor.lastName}</h3>
          <h5>Total Experience: {doctor.totalYearsOfExp} years</h5>
          <h5>Speciality: {doctor.speciality}</h5>
          <h5>Date of Birth: {doctor.dob}</h5>
          <h5>City: {doctor.address?.city}</h5>
          <h5>Email: {doctor.emailId}</h5>
          <h5>Mobile: {doctor.mobile}</h5>
          <h5>Rating: {doctor.rating}</h5>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
