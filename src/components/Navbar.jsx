
import { Link } from 'react-router'


function Navbar() {
  return (
    <div>
      <button><Link className='nav-link' to={'/'}>Home</Link></button>

      <button><Link className='nav-link' to={'/mailboxes'}>All Mails</Link></button>


      <button><Link className='nav-link' to={'/mailboxes/new-mailbox'}>Create Mail</Link></button>

    </div>
  )
}

export default Navbar