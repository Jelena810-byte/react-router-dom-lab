import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function LetterForm({ addLetter, mailboxes }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedMailboxId = searchParams.get("mailboxId") || "";

  const [mailboxId, setMailboxId] = useState(selectedMailboxId);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    addLetter({ _id: Date.now().toString(), mailboxId, recipient, message });
    setRecipient("");
    setMessage("");
    navigate(`/mailboxes/${mailboxId}`);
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
            <select value={mailboxId} onChange={(e) => setMailboxId(e.target.value)} required>
              <option value="">-- Select Mailbox --</option>
              {mailboxes.map((box) => (
                <option key={box._id} value={box._id}>Box #{box._id} ({box.boxOwner})</option>
              ))}
            </select>
          </label>

          <label>
            Recipient Name:
            <input value={recipient} onChange={(e) => setRecipient(e.target.value)} required />
          </label>

          <label>
            Message:
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
          </label>

          <button type="submit">Send Letter</button>
        </form>
      )}
    </main>
  );
}
