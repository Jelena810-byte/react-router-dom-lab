// src/components/MailboxList/MailboxList.jsx

import { Link } from "react-router-dom";

export default function MailboxList({ mailboxes }) {
  return (
    <main>
      <h2>Mailboxes</h2>

      {mailboxes.length === 0 ? (
        <p>No mailboxes yet. Create one!</p>
      ) : (
        <section>
          <ul>
            {mailboxes.map((box) => (
              <li key={box._id} className="mail-box">
                <Link to={`/mailboxes/${box._id}`}>
                  Mailbox #{box._id}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
