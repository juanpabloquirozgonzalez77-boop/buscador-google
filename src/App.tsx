import {  createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import './App.css'
import { SearchImg } from './components/Tabs/Search/components/SearchImg/SearchImg';
import SearchAll from './components/Tabs/Search/components/listSearch/SearchAll';
import { Search } from './components/Tabs/Search/Search';
import type { ResultAll } from './components/Tabs/Search/interface';


// const resultAll : ResultAll = {
//   searchAll: {
//     organic_results: []
//   }
// }

// function Layout() {
//   return (
//     <div style={{ marginLeft: '80px' }}>
      
//       <Outlet />
//     </div>
//   )
// }

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout />,
//     children: [
//       {
//         index: true,
//         element: <SearchAll />,
//       },
//       {
//         path: 'images',
//         element: <SearchImg />,
//       },
//     ],
//   },
// ])

function App() {
  return (
    <>
        <div style={{marginLeft: '80px'}}>
          <Search />
        </div>
    </>
  )
}

export default App
