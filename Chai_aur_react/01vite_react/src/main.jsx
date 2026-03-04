import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import App from './App.jsx'

function MyApp(){

  return(
    <div>
      <h1>Custom App</h1>
    </div>
  )
}
const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit Google</a>
)

const anotherUser ="chai aur react"
// const reactElement = {
//     type: 'a',
//     props: {
//         href: "https://google.com",
//         target: '_blanck'
//     },
//     children:'click me to visit google'
// }


const reactElement = React.createElement(
  'a',{
    href: 'https://google.com', target: '_black',
  }, 'click me to visit',
  anotherUser
)



createRoot(document.getElementById('root')).render(

    // <App/>
    reactElement

)
