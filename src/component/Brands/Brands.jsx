import  { useEffect, useMemo, useRef, useState } from 'react'
import { useApi } from '../../Hooks/useApi'
import useOffline from '../../Hooks/useOffline'



import React from 'react'

export default function Brands() {
  let [counter1,setCounter1]=useState(0)
  let [counter2,setCounter2]=useState(0)

  function increment1(){
    setCounter1(counter1+1)
    console.log(counter1)
  }
  function increment2(){
    setCounter2(counter2+1)
    console.log(counter2)
  }
   let myInput=useRef(0)
 
  useEffect(()=>{
    myInput.current.focus()
  })
  return (
    <div className='container'>
      <div className='row'>
        <input ref={myInput}/>
          <div className='w-4/12'>
              <p>counter1</p>
              <h1>{counter1}</h1>
              <button onClick={()=>{increment1()}} className='btn'>+</button>


          </div>
          <div className='w-4/12'>
             <p>counter2</p>
             <h1>{counter2}</h1>
              <button onClick={()=>{increment2()}} className='btn'>-</button>
          

          </div>
      </div>
    </div>
  )
}