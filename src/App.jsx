import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'
import { router } from './app.routes.jsx'
import { RouterProvider } from 'react-router'
import Login from './Features/Auth/Pages/Login.jsx'
import { AuthProvider } from './Features/Auth/auth.context.jsx'
import { InteviewProvider } from './Features/Interview/interview.context.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

 <AuthProvider>
   <InteviewProvider>
     <RouterProvider router={router} />
   </InteviewProvider>
  </AuthProvider> 
    
    </>
  )
}

export default App
