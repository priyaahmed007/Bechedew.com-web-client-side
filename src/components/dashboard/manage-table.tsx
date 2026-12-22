"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

type Row = Record<string, string>;
interface Action { label: string; show?: (row: Row) => boolean; confirm?: string; run: (row: Row) => Promise<unknown> }
interface Filter { name: string; label: string; options?: string[]; type?: "date" }
interface Props { title: string; path: string; columns: [string, string][]; actions?: Action[]; search?: boolean; filters?: Filter[]; top?: React.ReactNode; refresh?: number }

const ManageTable = ({ title, path, columns, actions = [], search, filters = [], top, refresh }: Props) => {
  const [rows, setRows] = useState<Row[]>();
  const [message, setMessage] = useState("Loading...");
  const [query, setQuery] = useState("");

  const load = useCallback((text: string) => {
    api(`${path}${text}`).then(({ data }) => setRows(data)).catch((error) => setMessage(error.message));
  }, [path]);
  useEffect(() => { load(query); }, [load, query, refresh]);

  const handleFilter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(Object.entries(Object.fromEntries(new FormData(event.currentTarget))).filter(([, value]) => value) as [string, string][]);
    setQuery(`?${params}`);
  };

  const run = async (action: Action, row: Row) => {
    if (action.confirm && !window.confirm(action.confirm)) return;
    try {
      await action.run(row);
      toast.success("Done");
      load(query);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      {top}
      {(search || filters.length > 0) && (
        <form onSubmit={handleFilter} className="mt-4 flex flex-wrap gap-2">
          {search && <input name="search" aria-label="Search" placeholder="Search" className="h-10 rounded-lg border border-line px-3" />}
          {filters.map((filter) => filter.type === "date" ? (
            <label key={filter.name} className="flex items-center gap-2 text-sm">{filter.label}
              <input type="date" name={filter.name} className="h-10 rounded-lg border border-line px-2" />
            </label>
          ) : (
            <select key={filter.name} name={filter.name} aria-label={filter.label} className="h-10 rounded-lg border border-line px-2">
              <option value="">{filter.label}</option>
              {filter.options?.map((option) => <option key={option}>{option}</option>)}
            </select>
          ))}
          <Button type="submit" size="sm">Apply</Button>
        </form>
      )}
      {!rows ? <p className="mt-6">{message}</p> : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-mist"><tr>{columns.map(([, label]) => <th key={label} className="p-3">{label}</th>)}{actions.length > 0 && <th className="p-3">Actions</th>}</tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td className="p-6 text-muted" colSpan={columns.length + 1}>Nothing to show.</td></tr>}
              {rows.map((row) => (
                <tr key={row._id} className="border-t border-line">
                  {columns.map(([key]) => <td key={key} className="p-3">{row[key]}</td>)}
                  {actions.length > 0 && (
                    <td className="flex flex-wrap gap-2 p-3">
                      {actions.filter((action) => !action.show || action.show(row)).map((action) => <Button key={action.label} size="sm" variant="outline" onClick={() => run(action, row)}>{action.label}</Button>)}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageTable;
