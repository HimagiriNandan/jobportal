import './App.css'
import { Provider } from 'react-redux';
import store from './store';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import JobBuilder from './pages/JobBuilder';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/SignUp';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuthLoader from './hooks/useAuthLoader';
import Roadmaps from './components/RoadMap';
import About from './components/About';
function App() {
  return (
    <Provider store={store}>
      <AuthWrapper />
    </Provider>
  );
}

function AuthWrapper() {
  const loading = useAuthLoader();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <ToastContainer />

      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/questions" element={<JobBuilder />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/roadmap" element={<Roadmaps />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
