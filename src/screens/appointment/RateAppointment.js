import React, { useState } from "react";
import "./rateappointment.css"; // (optional: create a CSS for styling)

const RateAppointment = ({ appointmentId, onClose }) => {
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState("");

  const handleCommentsChange = (event) => {
    setComments(event.target.value);
  };

  const handleStarClick = (starValue) => {
    setRating(starValue);
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      alert("Please select a star rating before submitting!");
      return;
    }

    try {
      const accessToken = localStorage.getItem("accessToken");

      const response = await fetch(`http://localhost:8080/appointments/${appointmentId}/rate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          rating,
          comments
        })
      });

      if (response.ok) {
        console.log("Appointment rated successfully!");
        alert("Thank you for rating the appointment!");
        onClose(); // Close the modal after successful rating
      } else {
        const errorData = await response.json();
        console.error("Failed to rate appointment:", errorData.message);
        alert(`Failed to rate: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error rating appointment:", error);
      alert("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="rate-appointment-container">
      <h2>Rate Your Appointment</h2>

      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= rating ? "filled" : ""}`}
            onClick={() => handleStarClick(star)}
          >
            ★
          </span>
        ))}
      </div>

      <div className="comments-section">
        <label htmlFor="comments">Comments:</label>
        <textarea
          id="comments"
          rows="4"
          cols="50"
          value={comments}
          onChange={handleCommentsChange}
          placeholder="Write any feedback here..."
        ></textarea>
      </div>

      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default RateAppointment;
