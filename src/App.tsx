import './App.css'
import { Route, Routes } from 'react-router-dom'
import Profiles from './pages/profiles'
import Home from './pages/home'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import { getUserContext } from './context/UserContext'

const App = () => {
  const navigate = useNavigate();
  const userContext = getUserContext()

  useEffect(() => {
    if (!userContext) return;

    if (!userContext.user) {
      navigate('profiles', { replace: true })
    } else {
      navigate('home', { replace: true })
    }
  }, [userContext.user])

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