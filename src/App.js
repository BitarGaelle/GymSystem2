import { BrowserRouter as Router, Route , Routes } from 'react-router-dom';

import HomePage from './pages/HomePage';
import AddMyMembership from './pages/AddMyMembership';
import ViewMyMembership from './pages/ViewMyMembership';
import PaymentPage from './pages/PaymentPage';
import ViewSchedule from './pages/ViewSchedule';
import ViewActivities from './pages/ViewActivities';


import Login from './AdminPage/Login';
import Dashboard from './AdminPage/Dashboard';
import ClientPage from './AdminPage/ClientPage';
import MembershipPage from './AdminPage/MembershipPage';
import ActivityPage from './AdminPage/ActivityPage';
import AddActivity from './AdminPage/AddActivity';

import './App.css';

function App() {
  return (
    <Router>
      <div>

        <Routes>

          <Route path='/' element={<HomePage/>}/> /*default page*/

          <Route path='/UserPage/HomePage' element={<HomePage/>}/>
          <Route path='/UserPage/AddMyMembership' element={<AddMyMembership />}/>
          <Route path='/UserPage/ViewMyMembership' element={<ViewMyMembership />}/>
          <Route path='/UserPage/PaymentPage' element={<PaymentPage />}/>
          <Route path='/UserPage/ViewSchedule' element={<ViewSchedule />}/>
          <Route path='/UserPage/ViewActivities' element={<ViewActivities />}/>

          <Route path='/AdminPage/Login' element={<Login />}/>
          <Route path='/AdminPage/Dashboard' element={<Dashboard />}/>
          <Route path='/AdminPage/ClientPage' element={<ClientPage />}/>
          <Route path='/AdminPage/MembershipPage' element={<MembershipPage />}/>
          <Route path='/AdminPage/ActivityPage' element={<ActivityPage />}/>
          <Route path='/AdminPage/AddActivity' element={<AddActivity />} />

        </Routes>

      </div>
    </Router>
  );
}

export default App;