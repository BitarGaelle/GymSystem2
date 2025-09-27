import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from "./ClientPage.module.css"; 

function ClientPage() {
    const [clients, setClients] = useState([]);
    const [filteredClients, setFilteredClients] = useState([]); // For filtered results
    const [searchQuery, setSearchQuery] = useState('');         // Search query
    const [error, setError] = useState(''); 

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

      useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await axios.get('http://localhost:3003/client');
            console.log('API Response:', response); 

            // Check if response.data is an array and has content
            if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                setClients(response.data); 
            } else {
                setClients([]);  // Handle case with no clients
            }
        } catch (err) {
            console.error('Error fetching clients data:', err);
            setError('Error fetching clients data');
        }
    };

     // Filter clients when the search query changes
     useEffect(() => {
        const lowerCaseQuery = searchQuery.toLowerCase(); 
        const results = clients.filter(client =>
            `${client.client_fname} ${client.client_lname}`.toLowerCase().includes(lowerCaseQuery)
        );
        setFilteredClients(results);
    }, [searchQuery, clients]);  

    return (
        <div className={styles.clientpage}>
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
            </div>
            {/* Display error message if there's an issue fetching data */}
            {error && <div className={styles.error}>{error}</div>}

            {/* Clients Table */}
            {filteredClients.length> 0 ? (
                <div className={styles.table}>
                    <h3>Clients</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Address</th>
                                <th>Phone</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredClients.map(client => (
                                <tr key={client.client_id}>
                                    <td>{client.client_fname}</td>
                                    <td>{client.client_lname}</td>
                                    <td>{client.address}</td>
                                    <td>{client.phone}</td>
                                    <td>{client.email}</td>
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

export default ClientPage;
