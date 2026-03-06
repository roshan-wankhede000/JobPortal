import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Nav from './component/Nav'
import Register from './component/Register'
import Login from './component/Login'
import Home from './component/Home'

function App() {
  let router = createBrowserRouter([
    {
      path:"/",
      element:<><Nav></Nav><Home></Home></>
    },
    {
      path:"/register",
      element:<><Nav></Nav><Register></Register></>
    },
    {
      path:"/login",
      element:<><Nav></Nav><Login></Login></>
    }
  ])
  return (
    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default App