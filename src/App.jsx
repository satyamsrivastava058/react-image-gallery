import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Card from './components/Card'
import Buttons from './components/Buttons'

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const {data} = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setUserData(data);
    }

    useEffect(function(){
      getData();
    }, [index])

    let printUserData = <h3 className='text-gray-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-semibold'>Loading...</h3>;

    if(userData.length > 0){
      printUserData = userData.map(function(elem,idx){

        return <div key={idx}>
          <Card elem={elem}/>
        </div>
      })
    }

  return (
    <div className='bg-black overflow-auto min-h-screen text-white'>
      <div className='flex h-[82%] flex-wrap gap-5 p-2'>
        {printUserData}
      </div>
      <Buttons index={index} setIndex={setIndex} setUserData={setUserData} />
    </div>
  )
}

export default App
