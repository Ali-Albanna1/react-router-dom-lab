import Home from "./pages/Home"
import MailboxList from "./pages/MailboxList"
import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import MailboxForm from "./pages/MailboxForm"
import MailboxDetails from "./pages/MailboxDetails"

function App() {

  return (
    <>
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>

        <Route path="/mailboxes" element={<MailboxList/>}/>

        <Route path="/mailboxes/:id" element={<MailboxDetails/>}/>

        <Route path="/mailboxes/new-mailbox" element={<MailboxForm/>}/>

        
      </Routes>
    </>
  )
}

export default App
