import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import NavBar from "./components/NavBar/NavBar";
import MailboxForm from "./components/MailboxForm/MailboxForm";
import MailboxList from "./components/MailboxList/MailboxList";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import LetterForm from "./components/LetterForm/LetterForm"; 



export default function App() {
  const [mailboxes, setMailboxes] = useState([]);
  const [letters, setLetters] = useState([]); // 🆕 new state

  function addBox(newMailbox) {
    // create a unique id for each mailbox
    //const updatedMailbox = {
      //_id: Date.now().toString(),
      //...newMailbox,
    //};
    //setMailboxes([...mailboxes, updatedMailbox]);
    setMailboxes([...mailboxes, { _id: Date.now().toString(), ...newMailbox }]);
  
  }

  function addLetter(newLetter) {
    // add unique id for each letter
    //const updatedLetter = { _id: Date.now().toString(), ...newLetter };
    //setLetters([...letters, updatedLetter]);
    setLetters([...letters, { _id: Date.now().toString(), ...newLetter }]);
  }



  return (
    <>
       <NavBar />
      <Routes>
        {/*Home page */}

        <Route path="/" element={<main><h1>Post Office</h1></main>} />

        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />

        <Route path="/new-mailbox" element={<MailboxForm addMailbox={addBox} mailboxes={mailboxes} />} />

        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes} letters={letters} />} />


        <Route
          path="/new-letter"
          element={<LetterForm addLetter={addLetter} mailboxes={mailboxes} />}
         
        />
      </Routes>
  
    </>

  );
};
