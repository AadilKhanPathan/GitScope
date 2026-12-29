import React from 'react'
import Navbar from './Navbar'
import GridBackgroundDemo from '@/components/grid-background-demo'
import Search from './Search'

export default function Hero() {
  return (
   <main className="flex items-center justify-center  min-h-screen overflow-hidden bg-background w-full">
   
         <GridBackgroundDemo className="flex flex-col">
           <div className="text-center space-y-4 z-20 w-full pt-5">
             <h1 className="text-4xl font-bold text-foreground sm:text-6xl">
               GitHub Profile Analyzer
             </h1>
   
             <p className="text-muted-foreground text-lg">
               Analyze your GitHub profile and discover your coding statistics.
             </p>
           </div>

           <Search className=" "/>
         </GridBackgroundDemo>
       </main>
  )
}
