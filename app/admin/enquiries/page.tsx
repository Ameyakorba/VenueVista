import { sql } from "@/lib/db";
export const dynamic = "force-dynamic";

export default async function Admin({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) {
    return <main className="p-10">Unauthorized. Add ?key=YOUR_ADMIN_KEY to the URL.</main>;
  }
  const rows = await sql`SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 100`;
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 font-serif text-3xl">Enquiries ({rows.length})</h1>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>{["ID", "Name", "Email", "Phone", "Venue", "Type", "Date", "Guests", "Created"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b bg-white">
                <td className="p-3">VV-{String(r.id).padStart(5, "0")}</td>
                <td className="p-3">{r.name}</td><td className="p-3">{r.email}</td><td className="p-3">{r.phone}</td>
                <td className="p-3">{r.venue_name}</td><td className="p-3">{r.event_type}</td>
                <td className="p-3">{new Date(r.event_date).toLocaleDateString("en-IN")}</td>
                <td className="p-3">{r.guest_count}</td>
                <td className="p-3">{new Date(r.created_at).toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}