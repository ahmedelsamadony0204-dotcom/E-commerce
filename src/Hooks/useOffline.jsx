import React, { useEffect, useState } from 'react'

export default function useOffline() {
let [isOnline,setOnline]=useState(false)

function detectOffline(){
  window.addEventListener("online",()=>{
   setOnline(true)
  })
  window.addEventListener("offline",()=>{
   setOnline(false)
  })
}
useEffect(()=>{
  detectOffline()
},[])
  return {isOnline}
  
}
