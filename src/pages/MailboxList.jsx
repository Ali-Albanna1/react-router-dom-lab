
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function MailboxList() {
    const [mail, setMail] = useState([])

    async function getAllMail () {
        
        const allMail = await axios.get(import.meta.env.VITE_API_URL)

        setMail(allMail.data)
    }

    useEffect(()=>{getAllMail()},[])

  return (

<div>{mail.map((oneMail)=> 
<>
<p>Owner: {oneMail.owner}</p>
<p>Size: {oneMail.size}</p>

<Link to={`/mailboxes/${oneMail._id}`}>See Mail Details</Link>

</>


)}</div>

    )}

export default MailboxList