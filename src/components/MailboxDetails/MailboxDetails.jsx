import { useParams, Link } from "react-router-dom";

export default function MailboxDetails({ mailboxes, letters }) {
  const { mailboxId } = useParams();
  const mailbox = mailboxes.find((m) => m._id === mailboxId);

  const mailboxLetters = letters.filter((l) => l.mailboxId === mailboxId);

  if (!mailbox) {
    return (
      <main>
        <h2>Mailbox Not Found!</h2>
        <Link to="/mailboxes">Back to Mailboxes</Link>
      </main>
    );
  }

  return (
    <main>
      <h2>Mailbox #{mailbox._id}</h2>
      <p><strong>Owner:</strong> {mailbox.boxOwner}</p>
      <p><strong>Size:</strong> {mailbox.boxSize}</p>

      <h3>Letters</h3>
      {mailboxLetters.length === 0 ? (
        <p>No letters yet.</p>
      ) : (
        <ul>
          {mailboxLetters.map((letter) => (
            <li key={letter._id}>
              <p><strong>To:</strong> {letter.recipient}</p>
              <p>{letter.message}</p>
            </li>
          ))}
        </ul>
      )}

      <Link to={`/new-letter?mailboxId=${mailbox._id}`}>✉️ Send a new letter</Link>
      <br />
      <Link to="/mailboxes">⬅️ Back to Mailboxes</Link>
    </main>
  );
}
