import { createBrowserRouter, Router, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'

const rouer = createBrowserRouter([

  {
    path:'/',
    element:
    <div>
      <Navbar />
      <Home />
    </div>,
  },
  {
    path:'/pastes',
    element:
    <div>
      <Navbar />
      <Paste />
    </div>,
  },
  {
    path:'/paste/:id',
    element:
    <div>
      <Navbar />
      <ViewPaste />
    </div>,
  },

])

function App() {
  

  return (
    <div>
      <RouterProvider router={rouer} />
    </div>
  )
}

export default App
