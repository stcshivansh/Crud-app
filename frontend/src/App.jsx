import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from './components/Products'
import toast, { Toaster } from 'react-hot-toast';
function App() {


  return (
    <div>
      <Products/>
      <Toaster />
    </div>
  )
}

export default App
