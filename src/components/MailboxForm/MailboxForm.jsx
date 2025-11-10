import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MailboxForm({ addMailbox }) {
  const navigate = useNavigate();

  const [boxOwner, setBoxOwner] = useState("");
  const [boxSize, setBoxSize] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!boxOwner || !boxSize) return;

    // Create new mailbox object
    addMailbox({
      boxOwner,
      boxSize,
    });

    // Reset form
    setBoxOwner("");
    setBoxSize("");

    // Redirect to mailbox list
    navigate("/mailboxes");
  }

  return (
    <main>
      <h2>New Mailbox</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Owner Name:
          <input
            type="text"
            value={boxOwner}
            onChange={(e) => setBoxOwner(e.target.value)}
            required
          />
        </label>

        <label>
          Box Size:
          <input
            type="text"
            value={boxSize}
            onChange={(e) => setBoxSize(e.target.value)}
            required
          />
        </label>

        <button type="submit">Create Mailbox</button>
      </form>
    </main>
  );
}
