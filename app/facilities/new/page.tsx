'use client';
import { useState } from 'react';

export default function NewFacility() {
  const [message, setMessage] = useState('');
  async function submit(e: any) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const payload = { ...data, latitude: Number(data.latitude), longitude: Number(data.longitude), catchmentPopulation: Number(data.catchmentPopulation) };
    const res = await fetch('/api/facilities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    setMessage(res.ok ? 'Facility registered successfully.' : 'Error registering facility. Confirm LGA/Ward IDs from seed data.');
  }
  return <main className="min-h-screen p-6 md:p-10 max-w-3xl mx-auto">
    <a href="/" className="text-sm">← Back to dashboard</a>
    <h1 className="text-3xl font-bold mt-4 mb-6">Register PHC Facility</h1>
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border rounded-2xl p-6">
      {['name','type','community','officerInCharge','phone','lgaId','wardId','latitude','longitude','catchmentPopulation'].map(field => <label key={field} className="text-sm font-medium">{field}<input name={field} required className="mt-1 w-full border rounded-lg p-3" /></label>)}
      <button className="md:col-span-2 rounded-xl bg-slate-900 text-white px-5 py-3">Save Facility</button>
      {message && <p className="md:col-span-2 text-sm">{message}</p>}
    </form>
  </main>;
}
