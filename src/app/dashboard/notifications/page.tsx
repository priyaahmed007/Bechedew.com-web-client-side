"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Note { _id: string; message: string; read: boolean; date: string }

const NotificationsPage = () => {
  const [notes, setNotes] = useState<Note[]>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api("/account/notifications").then(({ data }) => setNotes(data)).catch((error) => setMessage(error.message));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold">Notifications</h1>
      {!notes && <p className="mt-6">{message}</p>}
      {notes?.length === 0 && <p className="mt-6 text-muted">No notifications yet.</p>}
      {notes?.map((note) => (
        <p key={note._id} className={`mt-3 rounded-xl border border-line p-4 ${note.read ? "" : "bg-marigold"}`}>
          {note.message}<br /><span className="text-sm text-muted">{note.date}</span>
        </p>
      ))}
    </div>
  );
};

export default NotificationsPage;
