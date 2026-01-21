import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/layout/Navbar';
// Placeholder for future Dashboard
const Dashboard = () => <div className="p-10 text-center"><h1 className="text-3xl font-bold">Welcome to ReWear Dashboard</h1></div>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <>
            <Navbar />
            <Dashboard />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
