import {Routes, Route} from 'react-router-dom'
import HomePage from './pages/HomePage'
import OurStory from './pages/OurStory'
import Join from './components/Join'
import Policy from './pages/Policy'
import Terms from './pages/Terms'
import Welcome from './components/Welcome'
import SignIn from './components/SignIn'
import Display from './menus/Display'
import Library from './menus/library'
import Profile from './menus/profile'
import Stories from './menus/stories'
import Stats from './menus/stats'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ourStory" element={<OurStory />} />
        <Route path='/join' element={<Join />} />
        <Route path='/policy' element={<Policy />} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/welcome' element={<Welcome />} />
        <Route path='/display' element={<Display />} />
        <Route path='/signIn' element={<SignIn />} />
        <Route path='/library' element={<Library />} />
        <Route path='/profile' element={<Profile/>} />
        <Route path='/stories' element={<Stories />} />
        <Route path='/stats' element={<Stats />} />
      </Routes> 
    </>
  )
}

export default App
