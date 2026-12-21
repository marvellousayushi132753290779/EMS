import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../../utils/api'

const AddDepartment = () => {
    const navigate = useNavigate()
    const [department, setDepartment] = useState({
        dept_name: '',
        description: ''
    })

    const handleChange = (e) => {
        const {name, value} = e.target;
        setDepartment({...department, [name]: value})
    }

    const handleSubmit = async(e) => {
        e.preventDefault()
        try {
            const response = await axios.post(`${API_BASE_URL}/api/department/add`, department, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('token')}`
                }
            })
            if(response.data.success) {
                navigate("/admin-dashboard/departments")
            }
        } catch (error) {
            if(error.response && !error.response.data.success) {
                alert(error.response.data.error)
            }
        }
    }

  return (
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'> 
        <h2 className='text-2xl font-bold mb-6'>Add Department</h2>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="dept_name" className='text-sm font-medium text-gray-700'>Department Name</label>
                <input type='text' name='dept_name' onChange={handleChange} placeholder='Department Name' className='mt-1 w-full p-2 block border border-gray-300 rounded-md' required/>
            </div>
            <div className='mt-3'>
                <label htmlFor='description' className='block text-sm font-medium text-gray-700'>Description</label>
                <textarea name='description' onChange={handleChange} placeholder='Description' className='mt-1 p-2 block w-full border border-gray-300 rounded-md' rows="4"/>
            </div>
            <button type='submit' className='w-full mt-6 bg-teal-700 text-white font-bold py-2 px-4 rounded'>Add Department</button>
        </form>
    </div>
    
  )
}

export default AddDepartment