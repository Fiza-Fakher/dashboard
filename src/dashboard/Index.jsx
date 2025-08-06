import React from 'react'
import RightSidebar from './components/rightSidebar'
import LeftSidebar from './components/LeftSidebar'

function Index() {
  return (
    <>
    <div className='flex'>
  <div className='mt-38'>
    <LeftSidebar />
  </div>
  <div className='w-full ml-4'>
    <RightSidebar />
  </div>
</div>

    </>
  )
}

export default Index
