import './App.css'
import Dashboard from './pages/Dashboard';
import CreateCard from './pages/CreateCard';
import AllCards from './pages/AllCards';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/create' element={<CreateCard />} />
        <Route path='/all-cards' element={<AllCards />} />
      </Routes>
  )
}

export default App
