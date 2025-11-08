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
    const updatedMailbox = { _id: mailboxes.length + 1, ...newMailbox };
    setMailboxes([...mailboxes, updatedMailbox]);
  }

  function addLetter(newLetter) {
    // 🆕 add new letter
    setLetters([...letters, newLetter]);
  }

  return (
    <>
       < NavBar />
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
}
