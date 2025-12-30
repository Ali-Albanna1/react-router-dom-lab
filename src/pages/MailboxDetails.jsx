import axios from 'axios'
import  { useEffect, useState } from 'react'
import { useParams } from 'react-router'

function MailboxDetails() {

  const [mail, setMail] = useState(null) 

  const {id} = useParams()

  async function getMail(){
    try{
      const allMails = await axios.get(`${import.meta.env.VITE_API_URL}/${id}`)
      setMail(allMails.data)
    }
    catch(error){
      console.error(error)
    }
  }
  useEffect(()=>{getMail()},[])

  return (
    <div>
      {mail ? (<>
        <h2>Mail Details</h2>
        <p key={mail.owner}>Owner: {mail.owner}</p>
        <p>Size: {mail.size}</p>
        
        </>) : (<h2>Loading...</h2>)}
    </div>
  )
}

export default MailboxDetails