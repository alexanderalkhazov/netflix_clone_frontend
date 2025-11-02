import './App.css'
import { Route, Routes } from 'react-router-dom'
import Profiles from './pages/profiles'
import Home from './pages/home'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'

const App = () => {

  const navigate = useNavigate();
  const [isInitiedFromProfiles, setIsInitiedFromProfiles] = useState(false)

  useEffect(() => {
    if (!isInitiedFromProfiles) {
      navigate('profiles')
    } else {
      navigate('home')
    }
  }, [])

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='profiles' element={<Profiles />} />
        <Route path='home' element={<Home />} />
      </Routes>
    </>
  )
}

export default App