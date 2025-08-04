import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import About from './components/About/About';
import Portfolio from './components/Portfolio/Portfolio';
import Contact from './components/Contact/Contact';

function App() {
  const router = createBrowserRouter(
    [{
      path: "", element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "portfolio", element: <Portfolio /> },
        {path: "contact", element: <Contact />},
        { path: "*", element: <h1>sorry page not found , try again</h1>},
      ]
    },
    ]
  );
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
