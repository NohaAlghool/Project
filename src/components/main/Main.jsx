
import {useEffect, useState } from 'react'
import './main.css'
const Main = () => {
    const [count , setCount] = useState(0)
    useEffect(()=>{
      console.log('hi nohaa')
    },[count])
  return (
    <div className='main '>
        <div className="content d-flex justify-content-center align-items-center">
            <h1>{count}</h1>
        </div>
        <button className="btn btn-primary"
        
        onClick={()=>{
            setCount(prev=>prev+1)
        }}
        >count me
        </button>
    </div>
  )
}

export default Main