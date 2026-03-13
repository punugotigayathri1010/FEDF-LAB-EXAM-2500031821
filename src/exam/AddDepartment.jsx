import React, { useState } from 'react'
import './style.css'

export default function AddDepartment() {

  const [dpt,setDpt]=useState({
    DptName:'',
    DptId:'',
    email:'',
    contactNo:'',
    location:''
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDpt({
      ...dpt,
      [name]: value
    });
  };

  const handleSubmit=(e)=>{
    e.preventDefault();

    const existingdpt = JSON.parse(localStorage.getItem('departments')) || [];
    const newdpt = { ...dpt };
    existingdpt.push(newdpt);
    localStorage.setItem('departments', JSON.stringify(existingdpt));

    alert('Department added successfully');

    setDpt({
        DptName:'',
        DptId:'',
        email:'',
        contactNo:'',
        location:''
    })
  }

  return (
    <div>
        <h2>Add Department</h2>

        <form onSubmit={handleSubmit}>

          <label>Department Name</label>
          <input type='text' name='DptName' value={dpt.DptName} onChange={handleChange} required/><br/>

          <label>Department ID</label>
          <input type='number' name='DptId' value={dpt.DptId} onChange={handleChange} required/><br/>

          <label>Email</label>
          <input type='email' name='email' value={dpt.email} onChange={handleChange} required/><br/>

          <label>Contact No</label>
          <input type='tel' name='contactNo' value={dpt.contactNo} onChange={handleChange} required/><br/>

          <label>Location</label>
          <input type='text' name='location' value={dpt.location} onChange={handleChange} required/><br/>

   <button className="bg-[#b84a4a] text-white font-bold px-6 py-2 rounded-lg hover:bg-[#9b3a3a] transition cursor-pointer">
  Add Department
</button>
        </form>
    </div>
  )
}