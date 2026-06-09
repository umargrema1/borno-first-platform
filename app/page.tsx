async function getDashboard() {
  const res = await fetch('http://localhost:3000/api/dashboard', { cache: 'no-store' }).catch(() => null);
  if (!res) return null;
  return res.json();
}

function Card({ title, value }: { title: string; value: string | number }) {
  return <div className="rounded-2xl bg-white p-5 shadow-sm border"><p className="text-sm text-slate-500">{title}</p><h2 className="text-3xl font-bold mt-2">{value}</h2></div>;
}

export default async function Home() {
  const data = await getDashboard();
  return <main className="min-h-screen p-6 md:p-10">
    <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div><h1 className="text-3xl font-bold">Borno PHC Pulse</h1><p className="text-slate-600">Infrastructure, service delivery and supply chain monitoring dashboard.</p></div>
      <a href="/facilities/new" className="rounded-xl bg-slate-900 text-white px-5 py-3">Register Facility</a>
    </div>
    {!data ? <div className="rounded-xl bg-amber-50 p-4 border border-amber-200">Run the app after database setup. See README.</div> : <>
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card title="Total PHCs" value={data.totalFacilities} />
        <Card title="Functional" value={data.functional} />
        <Card title="Critical" value={data.critical} />
        <Card title="Avg Readiness" value={`${data.avgReadiness}%`} />
      </section>
      <section className="rounded-2xl bg-white shadow-sm border overflow-hidden">
        <div className="p-5 border-b"><h2 className="font-semibold">Facility Registry</h2></div>
        <table className="w-full text-sm"><thead className="bg-slate-50"><tr><th className="p-3 text-left">Facility</th><th className="p-3 text-left">LGA</th><th className="p-3 text-left">Ward</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Score</th></tr></thead>
        <tbody>{data.facilities.map((f: any) => <tr key={f.id} className="border-t"><td className="p-3 font-medium">{f.name}</td><td className="p-3">{f.lga.name}</td><td className="p-3">{f.ward.name}</td><td className="p-3">{f.status}</td><td className="p-3">{f.readinessScore}</td></tr>)}</tbody></table>
      </section>
    </>}
  </main>;
}
