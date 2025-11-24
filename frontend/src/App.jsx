import React from 'react'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import UserProvider from './context/userContext.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResumeEditor from './pages/ResumeEditor.jsx';
import TemplatesPage from './pages/TemplatesPage.jsx';


const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/templates' element={<TemplatesPage/>}/>
        <Route path='/editor/:id' element={<ResumeEditor/>}/>
      </Routes>
    </UserProvider>
  )
}

export default App