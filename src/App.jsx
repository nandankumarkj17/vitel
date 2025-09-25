import {BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import CdrData from './pages/CdrData';

function App() {
  return (
    // <Login/>
    <Router>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/cdr' element={<CdrData/>}/>
      </Routes>
    </Router>
  );
}

export default App;
