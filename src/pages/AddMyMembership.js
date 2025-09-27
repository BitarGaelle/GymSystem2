import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddMyMembership.module.css';
import axios from 'axios';

function AddMyMembership() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [membershipType, setMembershipType] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [totalPrice, setTotalPrice] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [prices, setPrices] = useState({});



  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get('http://localhost:3003/membershipprices');
        setPrices(response.data); 
      } catch (error) {
        console.error('Error fetching membership prices:', error);
      }
    };
  
    fetchPrices();
  }, []);

  

  useEffect(() => {
    // Initialize start and end dates
    const today = new Date().toISOString().split('T')[0];
    setStartDate(today);
    const initialEndDate = new Date(today);
    initialEndDate.setMonth(initialEndDate.getMonth() + 1);
    setEndDate(initialEndDate.toISOString().split('T')[0]);
  }, []);

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    const newEndDate = new Date(newStartDate);
    newEndDate.setMonth(newEndDate.getMonth() + 1);
    setEndDate(newEndDate.toISOString().split('T')[0]);
  };

  const calculateTotalPrice = () => {
    setTotalPrice(prices[membershipType] || 0);
  };

  useEffect(() => {
    calculateTotalPrice();
  }, [membershipType]);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (contact) => /^\+?[1-9]\d{1,14}$/.test(contact);


  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setAddress('');
    setEmail('');
    setContact('');
    setMembershipType('');
    setPaymentMethod('creditCard');
    setTotalPrice(0);
    const today = new Date().toISOString().split('T')[0];
    setStartDate(today);
    const initialEndDate = new Date(today);
    initialEndDate.setMonth(initialEndDate.getMonth() + 1);
    setEndDate(initialEndDate.toISOString().split('T')[0]);
    setShowForm(true);
    setShowMessage(false);
  };

  const handlePaymentButtonClick = async () => {
    if (!firstName || !lastName || !address || !email || !contact || !membershipType || !startDate || !endDate) {
      alert('Please fill in all required fields.');
      return;
    }

    if (!validateEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    if (!validatePhone(contact)) {
      alert('Please enter a valid phone number.');
      return;
    }

    const clientData = {
      client_fname: firstName,
      client_lname: lastName,
      address,
      email,
      phone: contact,
      membership_type: membershipType,
      payment_method: paymentMethod,
      total_price: totalPrice,
      start_date: startDate,
      end_date: endDate,
    };

    try {
      const response = await axios.post('http://localhost:3003/client', clientData);
      console.log('Client added successfully:', response);

      handleReset();
      setShowForm(false);

      if (paymentMethod === 'creditCard') {
        navigate('/UserPage/PaymentPage');
      } else {
        setShowMessage(true);
        alert('Please visit our gym within 2 days to pay in person.');
      }
    } catch (error) {
      console.error('Error adding client:', error);
      alert('An error occurred while adding your membership. Please try again.');
    }
  };

  const handleMembershipTypeChange = (e) => setMembershipType(e.target.value);

  const handleViewMyMembership = () => navigate('/UserPage/ViewMyMembership');

  return (
    <div className={styles.addmembershippage}>
      <div className={styles.App}>
        <h1>Add My Membership</h1>

        {showForm ? (
          <fieldset>
            <form onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="firstName">First Name*</label>
              <input
                type="text"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter your first name"
                required
              />

              <label htmlFor="lastName">Last Name*</label>
              <input
                type="text"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter your last name"
                required
              />

              <label htmlFor="address">Address*</label>
              <input
                type="text"
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your address"
                required
              />

              <label htmlFor="email">Email*</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />

              <label htmlFor="contact">Contact*</label>
              <input
                type="tel"
                id="contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Enter your mobile number"
                required
              />

              <label htmlFor="membershipType">Select Membership*</label>
              <select
                id="membershipType"
                value={membershipType}
                onChange={handleMembershipTypeChange}
                required
              >
                <option value="" disabled>
                  Select an option
                </option>
                {Object.keys(prices).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <label htmlFor="startDate">Start Date*</label>
              <input
                type="date"
                id="startDate"
                value={startDate}
                onChange={handleStartDateChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />

              <label htmlFor="endDate">End Date*</label>
              <input
                type="date"
                id="endDate"
                value={endDate}
                readOnly
                required
              />

              <label htmlFor="paymentMethod">Payment Method*</label>
              <select
                id="paymentMethod"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
              >
                <option value="creditCard">Credit Card</option>
                <option value="onSite">On Site (Pay in gym)</option>
              </select>

              <h3>Total Price: ${totalPrice}</h3>

              <button type="button" onClick={handleReset}>
                Reset
              </button>
              <button type="button" onClick={handlePaymentButtonClick}>
                Proceed to Payment
              </button>
            </form>
          </fieldset>
        ) : (
          <div>
            <h2>Thank You for Choosing Us</h2>
            <button type="button" onClick={handleViewMyMembership}>
              View My Membership
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddMyMembership;
