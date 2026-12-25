import { Input } from '@/components/ui/input'
import React from 'react'
import { Search as SearchIcon } from 'lucide-react'

export default function Search() {
  return (
    <div className=' z-50 flex items-center justify-center'>

      <div className='relative flex items-center justify-center bg-black'>
      <Input type="text" className={"rounded sm:w-2xl px-4 py-5 bg-black border-2 text-xl"} placeholder="enter github username" name="" id="" />
    <SearchIcon className='absolute right-2'/></div>
    </div>
  )
}
