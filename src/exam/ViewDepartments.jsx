import React, { useEffect, useState } from 'react'

export default function ViewDepartments() {
    const[dep,setDep]=useState('')
    useEffect(() => {
        const store=JSON.parse(localStorage.getItem('departments'))||[]
        setDep(store)
        
    }, []);

  return (
    <div>
<h2>List of Departments</h2>
{dep.length==0?<b>No departments are there</b>:
<table style={{border:1}}>
  <tr>
    <th>Department Name</th>
    <th>Department ID</th>
    <th>Email</th>
    <th>ContactNo</th>
    <th>Location</th>
  </tr>
  {
    dep.map((d,i)=>(
      <tr key={i}>
        <td>{d.DptName}</td>
        <td>{d.DptId}</td>
        <td>{d.email}</td>
        <td>{d.contactNo}</td>
        <td>{d.location}</td>
      </tr>
    ))
  }
</table>
}
    </div>
  )
}
