import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

const handleCount = () =>{
  setCount(count + 1);
}

  return (
 <>
 <div className='container'>
 <h1 className='text-center'> Sono la home</h1>
 <button onClick={handleCount} className='btn btn-primary'>{count}</button>
 </div>
 </>
  )
}

export default App
