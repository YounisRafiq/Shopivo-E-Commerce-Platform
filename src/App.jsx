import React, { useRef, useState } from 'react'
import Navbar from './Components/Navbar'
import Header from './Components/Header/Header'
import Loadingbar from 'react-top-loading-bar';

const App = () => {
 
  const [category , setCategory] = useState("");
  const [progress , setProgress] = useState(0);

  return (
    <div>
      <Loadingbar color='#f11946' height={3} progress={progress} />
      <Navbar setCategory = {setCategory} />
      <Header category = {category} setProgress = {setProgress} />
    </div>
  )
}

export default App
