"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Point { label: string; value: number }
interface Data {
  cards: { label: string; value: string | number }[];
  charts: { title: string; data: Point[] }[];
  lists: { title: string; rows: { title: string; detail: string }[] }[];
}

const BarChart = ({ title, data }: { title: string; data: Point[] }) => {
  const max = Math.max(...data.map((point) => point.value), 1);
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <h3 className="font-bold">{title}</h3>
      {data.length === 0 && <p className="mt-3 text-muted">No data yet.</p>}
      {data.map((point) => (
        <div key={point.label} className="mt-3 grid grid-cols-[8rem_1fr_auto] items-center gap-3 text-sm">
          <span className="truncate capitalize">{point.label}</span>
          <div className="h-3 rounded-full bg-mist"><div className="h-3 rounded-full bg-leaf" style={{ width: `${(point.value / max) * 100}%` }} /></div>
          <span className="font-semibold">{point.value}</span>
        </div>
      ))}
    </div>
  );
};

const LineChart = ({ title, data }: { title: string; data: Point[] }) => {
  const width = 400, height = 140, max = Math.max(...data.map((point) => point.value), 1);
  const step = data.length > 1 ? width / (data.length - 1) : 0;
  const spots = data.map((point, index) => [data.length > 1 ? index * step : width / 2, height - (point.value / max) * height] as const);
  const line = spots.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <h3 className="font-bold">{title}</h3>
      {data.length === 0 ? <p className="mt-3 text-muted">No data yet.</p> : (
        <>
          <svg viewBox={`-10 -10 ${width + 20} ${height + 20}`} className="mt-4 w-full text-leaf" role="img" aria-label={title}>
            <polygon points={`${spots[0][0]},${height} ${line} ${spots[spots.length - 1][0]},${height}`} fill="currentColor" opacity="0.15" />
            <polyline points={line} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            {spots.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="4" fill="currentColor"><title>{`${data[index].label}: ${data[index].value}`}</title></circle>)}
          </svg>
          <p className="mt-2 flex justify-between text-sm text-muted"><span>{data[0].label}</span><span>Highest: {max}</span><span>{data[data.length - 1].label}</span></p>
        </>
      )}
    </div>
  );
};

const Overview = ({ path, title }: { path: string; title: string }) => {
  const [data, setData] = useState<Data>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api(path).then(setData).catch((error) => setMessage(error.message));
  }, [path]);

  if (!data) return <p className="p-10">{message}</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.cards.map((card) => (
          <div key={card.label} className="rounded-xl border border-line bg-white p-5">
            <p className="text-muted">{card.label}</p>
            <p className="mt-1 font-display text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {data.charts.map((chart) => (/^Monthly/.test(chart.title) ? <LineChart key={chart.title} {...chart} /> : <BarChart key={chart.title} {...chart} />))}
        {data.lists.map((list) => (
          <div key={list.title} className="rounded-xl border border-line bg-white p-5">
            <h3 className="font-bold">{list.title}</h3>
            {list.rows.length === 0 && <p className="mt-3 text-muted">Nothing yet.</p>}
            {list.rows.map((row, index) => (
              <p key={index} className="mt-3 border-t border-line pt-3"><span className="font-semibold">{row.title}</span><br /><span className="text-muted">{row.detail}</span></p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Overview;
