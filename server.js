const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(bodyParser.json());
app.use(cors({ origin: 'http://localhost:3000' }));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'gaelle123',
    database: 'gym'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Database connected');
});


//------------------------------------------membership-prices--------------------------//
app.get('/membershipprices', (req, res) => {
    const query = 'SELECT activity_name, act_price FROM activity';
    db.query(query, (err, results) => {
      if (err) {
        console.error('Error fetching prices:', err);
        res.status(500).send('An error occurred while fetching prices');
      } else {
        const prices = {};
        results.forEach((activity) => {
          prices[activity.activity_name] = parseFloat(activity.act_price);
        });
        res.json(prices);
      }
    });
  });
  

//------------------------AddMyMembership-------------------------------//
app.post('/client', (req, res) => {
    const {
        client_fname,
        client_lname,
        address,
        email,
        phone,
        membership_type,
        payment_method,
        total_price,
        start_date,
        end_date
    } = req.body;

    // Validate required fields
    if (!client_fname || !client_lname || !address || !email || !phone || !membership_type || !payment_method || !total_price || !start_date || !end_date) {
        return res.status(400).json({ message: "All fields are required." });
    }

    // Check if the client already exists in the database
    const checkClientSql = "SELECT client_id FROM client WHERE email = ?";
    db.query(checkClientSql, [email], (err, clientData) => {
        if (err) {
            console.error("Error checking client:", err);
            return res.status(500).json({ message: "Error checking client", error: err.sqlMessage });
        }

        // If the client exists, retrieve client_id
        let client_id;
        if (clientData.length > 0) {
            client_id = clientData[0].client_id;
        } else {
            // If the client does not exist, insert new client
            const clientSql = "INSERT INTO client (client_fname, client_lname, address, email, phone) VALUES (?, ?, ?, ?, ?)";
            db.query(clientSql, [client_fname, client_lname, address, email, phone], (err, clientData) => {
                if (err) {
                    console.error("Error adding client:", err);
                    return res.status(500).json({ message: "Error adding client", error: err.sqlMessage });
                }

                client_id = clientData.insertId;
            });
        }

        // Check if the client already has the selected activity in the same date range
        const checkActivitySql = `
            SELECT * FROM membership
            WHERE client_id = ? 
            AND activity_id = (SELECT activity_id FROM activity WHERE activity_name = ?)
            AND (
                (start_date BETWEEN ? AND ?) OR
                (end_date BETWEEN ? AND ?) OR
                (? BETWEEN start_date AND end_date)
            );
        `;
        db.query(checkActivitySql, [client_id, membership_type, start_date, end_date, start_date, end_date, start_date], (err, activityData) => {
            if (err) {
                console.error("Error checking activity availability:", err);
                return res.status(500).json({ message: "Error checking activity availability", error: err.sqlMessage });
            }

            // If there is a conflict (i.e., the client already has the same activity within the date range)
            if (activityData.length > 0) {
                return res.status(400).json({ message: "Client already enrolled in this activity during the specified time range." });
            }

            // Insert membership data with the existing or newly created client_id
            const membershipSql = `
                INSERT INTO membership (membership_type, price, start_date, end_date, client_id, activity_id)
                SELECT ?, ?, ?, ?, ?, activity_id
                FROM activity
                WHERE activity_name = ?;
            `;
            db.query(membershipSql, [membership_type, total_price, start_date, end_date, client_id, membership_type], (err, membershipData) => {
                if (err) {
                    console.error("Error adding membership:", err);
                    return res.status(500).json({ message: "Error adding membership", error: err.sqlMessage });
                }

                const membership_id = membershipData.insertId;

                // Insert payment data, linking it to the membership_id
                const paymentSql = "INSERT INTO payment (payment_method, amount, payment_date, membership_id) VALUES (?, ?, NOW(), ?)";
                db.query(paymentSql, [payment_method, total_price, membership_id], (err, paymentData) => {
                    if (err) {
                        console.error("Error adding payment:", err);
                        return res.status(500).json({ message: "Error adding payment", error: err.sqlMessage });
                    }

                    res.status(201).json({ message: "Client, membership, and payment added successfully", membership_id });
                });
            });
        });
    });
});


//-----------------------------------ViewMyMembership------------------------------------//
app.get('/membership', (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    const query = `
        SELECT 
            c.client_fname, c.client_lname, c.email, c.phone, c.address, 
            m.membership_type, m.start_date, m.end_date, a.activity_name, 
            p.payment_method, p.amount, p.payment_date
        FROM 
            client c
        JOIN 
            membership m ON c.client_id = m.client_id
        JOIN 
            activity a ON m.activity_id = a.activity_id
        JOIN 
            payment p ON m.membership_id = p.membership_id
        WHERE 
            c.email = ?
    `;

    db.query(query, [email], (err, result) => {
        if (err) {
            console.error('Error fetching membership details:', err);
            return res.status(500).json({ message: 'Error fetching membership details' });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: 'No membership found for this email' });
        }

        res.json({ memberships: result });
    });
});

//-----------------------ViewSchedule------------------------------------//

app.get('/activityschedule', (req, res) => {
    const query = `
   SELECT 
     activityschedule.activity_id,
     activity.activity_name,
     activityschedule.day_of_week,
     activityschedule.start_hour,
     activityschedule.end_hour
   FROM 
     activityschedule
   LEFT JOIN 
     activity 
   ON activityschedule.activity_id = activity.activity_id;
  `;

    db.query(query, (err, result) => {
        if (err) {
            console.error("Error fetching schedules:", err);
            return res.status(500).send("Failed to fetch schedules");
        }

        console.log("Result from DB:", result);  // Log the full result from DB

        res.json(result);  // Send the fetched data as JSON
    });
});

//----------------------------------------------------total count-------------------------------------------------------//
app.get('/totalcount', (req, res) => {
    const queryClients = 'SELECT COUNT(*) AS totalClients FROM client';
    const queryMemberships = 'SELECT COUNT(*) AS totalMemberships FROM membership';
    const queryActivities = 'SELECT COUNT(*) AS totalActivities FROM activity';
  
    // Fetch all data in parallel
    db.query(queryClients, (err, resultClients) => {
      if (err) {
        res.status(500).send({ message: 'Error fetching clients data' });
        return;
      }
  
      db.query(queryMemberships, (err, resultMemberships) => {
        if (err) {
          res.status(500).send({ message: 'Error fetching memberships data' });
          return;
        }
  
        db.query(queryActivities, (err, resultActivities) => {
          if (err) {
            res.status(500).send({ message: 'Error fetching activities data' });
            return;
          }
  
          // Send the total counts as a JSON response
          res.json({
            totalClients: resultClients[0].totalClients,
            totalMemberships: resultMemberships[0].totalMemberships,
            totalActivities: resultActivities[0].totalActivities,
          });
        });
      });
    });
  });

//------------------------------ClientsPage-------------------------//
app.get('/client', (req, res) => {
    const query = 'SELECT client_fname, client_lname, address, phone, email FROM client';
  
    db.query(query, (err, results) => {
      if (err) {
        console.error('Error fetching clients:', err);
        return res.status(500).json({ message: 'Error fetching clients data' });
      }
      res.json(results);
    });
  });
  

//----------------------------------MembershipPage--------------------------------//
app.get('/membership2', (req, res) => {
    console.log('Request received at /membership2');
    const query = "SELECT * FROM membership";
    db.query(query, (err, result) => {
        if (err) {
            console.log(err);
            console.error('Database query error:', err);
            return res.status(500).json({ message: 'Error fetching memberships', error: err.sqlMessage });
        }
        console.log('Query successful:', result);
        res.json(result);
    });
});

//---------------------------------------cancelMembership----------------------------------------------//
app.delete('/deletemembership/:id', (req, res) => {
    const membershipId = req.params.id;

    // Step 1: Delete the associated payment records
    const deletePaymentSql = 'DELETE FROM payment WHERE membership_id = ?';
    db.query(deletePaymentSql, [membershipId], (err, paymentResult) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Error deleting associated payment' });
        }

        // Step 2: Delete the membership record
        const deleteMembershipSql = 'DELETE FROM membership WHERE membership_id = ?';
        db.query(deleteMembershipSql, [membershipId], (err, membershipResult) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: 'Error deleting membership' });
            }

            if (membershipResult.affectedRows === 0) {
                return res.status(404).json({ error: 'Membership not found' });
            }

            res.status(200).json({ message: 'Membership and associated payment deleted successfully' });
        });
    });
});

//-----------------------------------------------ActivityPage----------------------------------------//
app.get('/activity', (req, res) => {
    const query = "SELECT * FROM activity"; // Query for activity data
    db.query(query, (err, result) => {
        if (err) {
            console.error('Error fetching activities:', err);
            return res.status(500).json({ message: 'Error fetching activities', error: err.sqlMessage });
        }
        res.json(result); // Return activity data
    });
});

//------------------------------------------Trainer-----------------------------------------------//
app.get('/trainers', (req, res) => {
    const sql = 'SELECT trainer_id, trainer_name FROM trainer';  

    db.query(sql, (err, results) => {
      if (err) {
        console.error('Error fetching trainers:', err);
        return res.status(500).json({ error: 'Error fetching trainers' });
      }
  
      res.status(200).json(results);  // Send back the list of trainers
    });
  });

//-------------------------------------------AddActivity-----------------------------------------//
app.post('/addActivity', (req, res) => {
    const { activity_name, act_price, trainer_id, schedules } = req.body;

    // Step 1: Insert the activity into the 'activity' table
    const insertActivitySql = 'INSERT INTO activity (activity_name, act_price) VALUES (?, ?)';
    db.query(insertActivitySql, [activity_name, act_price], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Error adding activity' });
        }

        const activityId = result.insertId;  // Get the ID of the inserted activity

        // Step 2: Insert schedules into 'activityschedule' table
        const schedulePromises = schedules.map(schedule => {
            return new Promise((resolve, reject) => {
                const insertScheduleSql = 'INSERT INTO activityschedule (activity_id, day_of_week, start_hour, end_hour) VALUES (?, ?, ?, ?)';
                db.query(insertScheduleSql, [activityId, schedule.day, schedule.startTime, schedule.endTime], (err) => {
                    if (err) {
                        reject(new Error('Error adding schedule'));
                    } else {
                        resolve();
                    }
                });
            });
        });

        Promise.all(schedulePromises)
            .then(() => {
                // Step 3: Insert the trainer-activity relationship into 'trainer_activity' table
                const insertTrainerActivitySql = 'INSERT INTO trainer_activity (activity_id, trainer_id) VALUES (?, ?)';
                db.query(insertTrainerActivitySql, [activityId, trainer_id], (err) => {
                    if (err) {
                        console.log(err);
                        return res.status(500).json({ error: 'Error linking trainer to activity' });
                    }

                    res.status(200).json({ message: 'Activity added successfully with schedules and trainer linked' });
                });
            })
            .catch(err => {
                res.status(500).json({ error: err.message });
            });
    });
});

//------------------------------------------deleteactivity-----------------------------------//
app.delete('/delActivity/:id', (req, res) => {
    const activityId = req.params.id;

    // SQL query to delete from the trainer_activity table
    const deleteTrainerActivitySql = 'DELETE FROM trainer_activity WHERE activity_id = ?';

    // SQL query to delete from the activity table
    const deleteActivitySql = 'DELETE FROM activity WHERE activity_id = ?';

    // First, delete the related rows in the trainer_activity table
    db.query(deleteTrainerActivitySql, [activityId], (err, result) => {
        if (err) {
            console.error('Error deleting from trainer_activity:', err);
            return res.status(500).json({ error: 'Error deleting from trainer_activity' });
        }

        // Then delete the activity itself
        db.query(deleteActivitySql, [activityId], (err, result) => {
            if (err) {
                console.error('Error deleting activity:', err);
                return res.status(500).json({ error: 'Error deleting activity' });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Activity not found' });
            }

            res.status(200).json({ message: 'Activity and related data deleted successfully' });
        });
    });
});

//---------------------------------------------------------------------------------------------------//

app.listen(3003, () => {
    console.log(`Server is running on port 3003`);
});
