
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './pages/signup'
import Login from './pages/login'
import Todos from './pages/Todos'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
 

  return (
   <div>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/todos' element={<ProtectedRoute><Todos/></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
