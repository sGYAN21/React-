import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'
const Github = () => {
  const data = useLoaderData()
//   const [data,setData] = useState([])
//   useEffect(()=>{
//     fetch('https://api.github.com/users/sGYAN21')
//     .then(response =>response.json())
//     .then(data =>{
//       console.log(data);
//       setData(data)
      
//     })
//   },[])
  return (
    <div className='text-center m-4 bg-gray-700 text-white p-4 text-3xl rounded-lg'>
        Github Followers: {data.followers}
        <img className='rounded-4xl ' src={data.avatar_url} alt="Git Picture" width={300}/>
    </div>
  )
}

export default Github


export const githubInfoLoader = async ()=>{
  const respose = await fetch('https://api.github.com/users/sGYAN21')
  return respose.json()
}