import Navbar from './components/Navbar'
import NoteMenu from './pages/NoteMenu'
import SavedNote from './pages/SavedNote'
import Profile from './pages/Profile'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Navbar /><NoteMenu /></>
  },
  {
    path: '/saved-note',
    element: <><Navbar /><SavedNote /></>
  },
  {
    path: '/profile',
    element: <><Navbar /><Profile /></>
  }
])


const App = () => {


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App