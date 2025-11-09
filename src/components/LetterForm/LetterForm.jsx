import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LetterForm({ addLetter, mailboxes }) {
  const [mailboxId, setMailboxId] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  

  

  
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const newLetter = {
      mailboxId: Number(mailboxId),
      recipient,
      message,
    };

    addLetter(newLetter);
    navigate(`/mailboxes/${mailboxId}`); // redirect to that mailbox
  }

  return (
    <main>
      <h2>New Letter</h2>

      {mailboxes.length === 0 ? (
        <p>No mailboxes exist yet. Create one first!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            Mailbox:
            <select
              value={mailboxId}
              onChange={(e) => setMailboxId(e.target.value)}
              required
            >
              <option value="">-- Select Mailbox --</option>
              {mailboxes.map((box) => (
                <option key={box._id} value={box._id}>
                  Box #{box._id} ({box.boxOwner})
                </option>
              ))}
            </select>
          </label>

          <label>
            Recipient Name:
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              required
            />
          </label>

          <label>
            Message:
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </label>

          <button type="submit">Send Letter</button>
        </form>
      )}
    </main>
  );
}
