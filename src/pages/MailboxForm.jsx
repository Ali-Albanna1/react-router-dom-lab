import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

function MailboxForm() {
   
   const [formData, setFormData] = useState({
        owner: '',
        size: ''
    })

    const navigate =useNavigate()

    async function handleSubmit (event) {
      
      try{
        event.preventDefault()

        const createMail = await axios.post(import.meta.env.VITE_API_URL,formData)
        navigate('/mailbox')

      }catch(error) {
        console.error(error);
      }
        
      
    }

    async function handleChange(event){

      try{

        setFormData({...formData,[event.target.name] : event.target.value})

      }catch(error){
        console.error(error)
      }
    }


       useEffect(()=>{console.log(formData)},[formData])
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="owner">Owner:</label>
        <input onChange={handleChange} value={formData.owner} name='owner' type="text" id='owner' />

        <label htmlFor="size">Size:</label>
        <input onChange={handleChange} value={formData.size} name='size' type="text" id='size' />

        <button>Create Mail</button>


      </form>
    </div>
  )
}

export default MailboxForm