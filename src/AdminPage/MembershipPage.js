import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from "./MembershipPage.module.css"; // Assuming you have styling in this file

function MembershipPage() {
    const [memberships, setMemberships] = useState([]);
    const [filteredMemberships, setFilteredMemberships] = useState([]); // For filtered results
    const [searchQuery, setSearchQuery] = useState('');         // Search query
    const [error, setError] = useState('');  // Declare error state

    const navigate = useNavigate();

    const handleDashboard = () => {
        navigate('/AdminPage/Dashboard');
    };

    const handleClient = () => {
        navigate('/AdminPage/ClientPage');
    };

    const handleMembership = () => {
        navigate('/AdminPage/MembershipPage');
    };

    const handleActivity = () => {
        navigate('/AdminPage/ActivityPage');
    };

    useEffect(() => {
        fetchMemberships();
    }, []);

    const fetchMemberships = async () => {
        try {
            const response = await axios.get('http://localhost:3003/membership2');
            console.log('API Response:', response); // Log the entire response object

            // Check if response.data is an array and has content
            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                setMemberships(response.data); // Set membership data if available
            } else {
                setMemberships([]); // Handle case with no memberships
            }
        } catch (err) {
            console.error('Error fetching memberships data:', err);
            setError('Error fetching memberships data');
        }
    };

    useEffect(() => {
        const lowerCaseQuery = searchQuery.toLowerCase();
        const results = memberships.filter(membership =>
            membership.membership_type.toLowerCase().includes(lowerCaseQuery)
        );
        setFilteredMemberships(results);
    }, [searchQuery, memberships]);

    const handleDelete = async (membershipId) => {
        try {
            const response = await axios.delete(`http://localhost:3003/deletemembership/${membershipId}`);
            console.log('Membership deleted:', response);

            // Remove deleted membership from state without needing to refetch data
            setMemberships(memberships.filter(membership => membership.membership_id !== membershipId));
            setFilteredMemberships(filteredMemberships.filter(membership => membership.membership_id !== membershipId));
        } catch (err) {
            console.error('Error deleting membership:', err);
            setError('Error deleting membership');
        }
    };


    return (
        <div className={styles.membershippage}>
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
                    placeholder="Search memberships..."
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
            </div>

            {/* Display error message if there's an issue fetching data */}
            {error && <div className={styles.error}>{error}</div>}

            {/* Memberships Table */}
            {filteredMemberships.length > 0 ? (
                <div className={styles.table}>
                    <h3>Memberships</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Activity name</th>
                                <th>Start date</th>
                                <th>End date</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMemberships.map(membership => (
                                <tr key={membership.membership_id}>
                                    <td>{membership.membership_type}</td>
                                    <td>{membership.start_date}</td>
                                    <td>{membership.end_date}</td>
                                    <td>{membership.price}</td>
                                    <td>
                                        <button
                                            className={styles.deleteButton}
                                            onClick={() => handleDelete(membership.membership_id)}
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
                <div className={styles.nodata}>No memberships data available</div>
            )}
        </div>
    );
}

export default MembershipPage;
