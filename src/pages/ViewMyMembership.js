import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import styles from "./ViewMyMembership.module.css"; // Importing the CSS module

const ViewMyMembership = () => {
  const [email, setEmail] = useState(""); // Store the email input from the user
  const [membershipData, setMembershipData] = useState(null); // Store fetched membership data
  const [error, setError] = useState(""); // Store any error messages
  const [loading, setLoading] = useState(false); // Manage loading state
  const navigate = useNavigate();

  // Handle email change
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload on form submission
    setError(""); // Reset error message
    setLoading(true); // Start loading

    if (email) {
      axios
        .get(`http://localhost:3003/membership?email=${email}`)
        .then((response) => {
          setMembershipData(response.data.memberships);
          setError(""); // Reset error on successful response
          setEmail(""); // Clear the input field after successful submission
        })
        .catch((error) => {
          setError("No membership found for this email or error fetching data.");
          setMembershipData(null);
        })
        .finally(() => {
          setLoading(false); // Stop loading after request completes
        });
    } else {
      setError("Please enter an email.");
      setLoading(false);
    }
  };

  const goToSchedule = () => {
    navigate("/UserPage/ViewSchedule"); // Navigates to the schedule page
  };

  return (
    <div className={styles.container}>
      <h2>View My Membership</h2>

      {/* Form for email input and submitting to view membership */}
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputSection}>
          <input
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
            className={styles.emailInput}
            required
          />
          <button type="submit" className={styles.fetchButton}>
            View Membership
          </button>
        </div>
      </form>

      {/* Error message */}
      {error && <p className={styles.errorMessage}>{error}</p>}

      {/* Loading indicator */}
      {loading && <p className={styles.loadingMessage}>Loading...</p>}

      {/* Displaying the fetched membership data */}
      {membershipData && membershipData.length > 0 && (
        <div className={styles.membershipDetails}>
          {membershipData.map((membership, index) => (
            <div key={index} className={styles.card}>
              <h3 className={styles.activityName}>{membership.activity_name}</h3>
              <p className={styles.detail}>
                <strong>Start Date:</strong> {new Date(membership.start_date).toLocaleDateString()}
              </p>
              <p className={styles.detail}>
                <strong>End Date:</strong> {new Date(membership.end_date).toLocaleDateString()}
              </p>
              <p className={styles.detail}>
                <strong>Payment Method:</strong> {membership.payment_method}
              </p>
              <p className={styles.detail}>
                <strong>Payment Amount:</strong> ${membership.amount}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* If no membership found */}
      {membershipData && membershipData.length === 0 && (
        <p className={styles.noResults}>No membership found for this email.</p>
      )}

      <button onClick={goToSchedule} className={styles.scheduleButton}>
        View Schedule
      </button>

    </div>
  );
};

export default ViewMyMembership;
