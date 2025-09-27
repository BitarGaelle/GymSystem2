import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import styles from './ViewSchedule.module.css';

const ViewSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true); // To manage loading state
  const [error, setError] = useState(""); // To manage error state

  const navigate = useNavigate();

  useEffect(() => {
    // Fetch schedules from the backend
    axios.get("http://localhost:3003/activityschedule")
      .then(response => {
        setSchedules(response.data);
        setLoading(false); // Stop loading after data is fetched
      })
      .catch(error => {
        console.error("There was an error fetching the schedules!", error);
        setError("Failed to load schedules.");
        setLoading(false); // Stop loading on error
      });
  }, []);

  if (loading) {
    return <p>Loading schedules...</p>; // Loading state
  }

  // Function to navigate back to the homepage
  const goToHomePage = () => {
    navigate('/UserPage/HomePage');
  };

  return (
    <div className={styles.container}>
      <h1>Activity Schedules</h1>

      {/* Note about gym schedule */}
      <p className={styles.infoNote}>
        Please note: The regular gym is open 24 hours a day, 7 days a week!
      </p>

      {error && <p className={styles.errorMessage}>{error}</p>} {/* Error message */}

      <table className={styles.scheduleTable}>
        <thead>
          <tr>
            <th>Activity Name</th>
            <th>Day of the Week</th>
            <th>Start Time</th>
            <th>End Time</th>
          </tr>
        </thead>
        <tbody>
          {schedules.length > 0 ? (
            schedules.map((schedule, index) => (
              <tr key={index}>
                <td>{schedule.activity_name || 'N/A'}</td> {/* Check if the name exists */}
                <td>{schedule.day_of_week}</td>
                <td>{schedule.start_hour}</td>
                <td>{schedule.end_hour}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No schedules available.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Button to go back to the homepage */}
      <button className={styles.backButton} onClick={goToHomePage}>
        Back to Homepage
      </button>
    </div>
  );
};

export default ViewSchedule;
