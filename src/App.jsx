import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sample from './pages/Sample'
import 'bootstrap/dist/css/bootstrap.min.css';
import Cards from './pages/Cards'

function App() {
  const [count, setCount] = useState(0)

  return (

    <>
      {/* <h1>hello</h1>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deleniti officia veritatis repudiandae ullam eaque corrupti recusandae suscipit vitae fuga voluptatum harum deserunt, nulla dolore dolores facilis numquam doloremque! Soluta, aliquid!</p> */}
      <Sample/>
      {/* <Button/> */}
      <Cards/>
      
    </>
  )
}

export default App
