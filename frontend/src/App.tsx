import { Route, Routes } from 'react-router-dom'
import './App.css'
import Booklist from './components/Booklist/Booklist';
import Homepage from './components/Homepage/Homepage';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/books' element={<Booklist/>}/>
    </Routes>
  )
}

export default App
