import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./NoteDetails.css";

function NoteDetails() {
  const { id } = useParams();
  const [rating, setRating] = useState(0);

  return (
    <div className="note-details-container">
      <div className="note-details-card">
        <h2>Note Details (ID: {id})</h2>

        <p><strong>Title:</strong> Data Structures Notes</p>
        <p><strong>Description:</strong> Complete DSA notes for semester exams.</p>
        <p><strong>Subject:</strong> Data Structures</p>
        <p><strong>Semester:</strong> Semester 3</p>
        <p><strong>Branch:</strong> CSE</p>
        <p><strong>Tags:</strong> DSA, Important, Exam</p>

        <button className="download-btn">Download Note</button>

        <div className="rating-section">
          <h3>Rate this Note:</h3>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= rating ? "star active" : "star"}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default NoteDetails;
