"use client";

import { use, useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Details {
  user: Record<string, string>;
  lists: { title: string; rows: { title: string; detail: string }[] }[];
}

const UserDetailsPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const [data, setData] = useState<Details>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api(`/manage/users/${id}/details`).then(setData).catch((error) => setMessage(error.message));
  }, [id]);

  if (!data) return <p className="p-10">{message}</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{data.user.name}</h1>
      <div className="space-y-1 rounded-xl border border-line bg-white p-5">
        <p>Email: {data.user.email}</p>
        <p>Phone: {data.user.phone}</p>
        <p>Role: {data.user.role}, seller status: {data.user.sellerStatus}</p>
        <p>Business: {data.user.business}</p>
        <p>Account: {data.user.account}</p>
      </div>
      {data.lists.map((list) => (
        <div key={list.title} className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-bold">{list.title}</h2>
          {list.rows.length === 0 && <p className="mt-2 text-muted">Nothing yet.</p>}
          {list.rows.map((item, index) => (
            <p key={index} className="mt-3 border-t border-line pt-3"><span className="font-semibold">{item.title}</span><br /><span className="text-muted">{item.detail}</span></p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default UserDetailsPage;
