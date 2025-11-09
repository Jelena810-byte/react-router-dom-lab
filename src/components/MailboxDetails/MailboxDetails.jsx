import { useParams, Link } from "react-router-dom";

export default function MailboxDetails({ mailboxes, letters }) {
  const { mailboxId } = useParams();

  const selectedBox = mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );

  const selectedLetters = letters.filter(
    (letter) => letter.mailboxId === Number(mailboxId)
  );
  
  //console.log("All letters:", letters);
  //console.log("Mailbox ID from URL:", mailboxId);
  //console.log("Selected letters:", selectedLetters);


  if (!selectedBox) {
    return (
      <main>
        <h2>Mailbox Not Found!</h2>
        <Link to="/mailboxes">Back to Mailboxes</Link>
      </main>
    );
  }

  return (
    <main>
      <h2>Mailbox #{selectedBox._id}</h2>
      <p><strong>Owner:</strong> {selectedBox.boxOwner}</p>
      <p><strong>Size:</strong> {selectedBox.boxSize}</p>

      <h3>Letters</h3>
      {selectedLetters.length === 0 ? (
        <p>No letters yet.</p>
      ) : (
        <ul className="letters">
          {selectedLetters.map((letter, idx) => (
            <li key={idx}>
              <p><strong>To:</strong> {letter.recipient}</p>
              <p>{letter.message}</p>
            </li>
          ))}
        </ul>
      )}

      <Link to="/new-letter">✉️ Send a new letter</Link>
    </main>
  );
}


