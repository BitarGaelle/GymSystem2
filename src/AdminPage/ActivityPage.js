import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from "./ActivityPage.module.css";  // Assuming you have styling in this file

function ActivityPage() {
    const [activities, setActivities] = useState([]);
    const [filteredActivities, setFilteredActivities] = useState([]); // For filtered results
    const [searchQuery, setSearchQuery] = useState('');         // Search query
    const [error, setError] = useState('');  // Declare error state

    const navigate = useNavigate();

    const handleDashboard = () => {
        navigate('/AdminPage/Dashboard');
    }

    const handleClient = () => {
        navigate('/AdminPage/ClientPage');
    };

    const handleMembership = () => {
        navigate('/AdminPage/MembershipPage');
    };

    const handleActivity = () => {
        navigate('/AdminPage/ActivityPage');
    };

    const handleAddAct = () => {
        navigate('/AdminPage/AddActivity');
    }
    useEffect(() => {
        fetchActivities();
    }, []);

    const fetchActivities = async () => {
        try {
            const response = await axios.get('http://localhost:3003/activity');
            console.log('API Response:', response);  // Log the entire response object

            // Check if response.data is an array and has content
            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                setActivities(response.data);
            } else {
                setActivities([]);
            }
        } catch (err) {
            console.error('Error fetching activities data:', err);
            setError('Error fetching cactivities data');
        }
    };

    useEffect(() => {
        const lowerCaseQuery = searchQuery.toLowerCase();
        const results = activities.filter((activity) =>
            activity.activity_name.toLowerCase().includes(lowerCaseQuery)
        );
        setFilteredActivities(results);
    }, [searchQuery, activities]);


    const handleDeleteActivity = async (id) => {
        if (window.confirm('Are you sure you want to delete this activity?')) {
            try {
                await axios.delete(`http://localhost:3003/delActivity/${id}`);
                fetchActivities();
            } catch (err) {
                console.error('Error deleting activity:', err);
                alert('Error deleting activity');
            }
        }
    }
    
    return (
        <div className={styles.activitypage}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <h2>Admin Panel</h2>
                </div>
                <nav className={styles.nav}>
                    <ul>
                        <li>
                            <button onClick={handleDashboard} className={styles.navItem}>
                                Dashboard
                            </button>
                        </li>
                        <li>
                            <button onClick={handleClient} className={styles.navItem}>
                                Clients
                            </button>
                        </li>

                        <li>
                            <button onClick={handleMembership} className={styles.navItem}>
                                Memberships
                            </button>
                        </li>

                        <li>
                            <button onClick={handleActivity} className={styles.navItem}>
                                Activities
                            </button>
                        </li>

                    </ul>
                </nav>
            </aside>

            <div className={styles.searchBar}>
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                />
                <button
                    onClick={() => {
                        console.log("Search submitted:", searchQuery);
                        // Add any additional logic if necessary
                    }}
                    className={styles.searchButton}
                >
                    Search
                </button>

                <button
                    onClick={handleAddAct}
                    className={styles.actionButton}
                >
                    Add Activity
                </button>
            </div>
            {/* Display error message if there's an issue fetching data */}
            {error && <div className={styles.error}>{error}</div>}

            {/* Clients Table */}
            {filteredActivities.length > 0 ? (
                <div className={styles.table}>
                    <h3>Activities</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Activity ID</th>
                                <th>Activity Name</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredActivities.map(activity => (
                                <tr key={activity.activity_id}>
                                    <td>{activity.activity_id}</td>
                                    <td>{activity.activity_name}</td>
                                    <td>{activity.act_price}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDeleteActivity(activity.activity_id)}
                                            className={styles.actionButton}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className={styles.nodata}>No clients data available</div>
            )}
        </div>


    );
}

export default ActivityPage;
