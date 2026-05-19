import React, { Suspense } from 'react'
import './App.css'
 const RemoteNavbar = React.lazy(() => import('navbarApp/Navbar'))
function App() {
  return (
    <>
       <div>       
        <Suspense fallback={<div>Loading...</div>}>
        <RemoteNavbar />
        </Suspense>

 </div>
    </>
  )
}

export default App


// import React, { Suspense } from 'react'

// const RemoteNavbar = React.lazy(() => import('navbarApp/Navbar'))
// console.log(RemoteNavbar, "BBB")

// function App() {
//   return (
//     <div>
//       <Suspense fallback={<div>Loading...</div>}>
//         <RemoteNavbar />
//       </Suspense>

//       <h1>Host Application</h1>
//     </div>
//   )
// }

// export default App
