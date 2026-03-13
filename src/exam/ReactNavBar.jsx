import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import AddDepartment from './AddDepartment'
import ViewDepartments from './ViewDepartments'
import ApiDemo from './ApiDemo'
import PageNotFound from './PageNotFound'
import './style.css'
export default function ReactNavBar() {
  return (
    <div>
      <nav className='tag'>
        <Link to='/'>Home</Link>
        <Link to='/adddepartment'>AddDepartment</Link>
        <Link to='/viewdepartments'>ViewDepartments</Link>
        <Link to='/apidemo'>ApiDemo</Link>
        </nav>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/adddepartment' element={<AddDepartment/>}/>
            <Route path='/viewdepartments' element={<ViewDepartments/>}/>
            <Route path='/apidemo' element={<ApiDemo/>}/>
            <Route path='*' element={<PageNotFound/>}/>
        </Routes>
    </div>
  )
}
