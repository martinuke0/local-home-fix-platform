'use client';

import { useState } from 'react';

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Garage Door Repair',
    address: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: POST to /api/bookings + notify techs
    console.log('Booking request:', form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-green-800">Request received!</h3>
        <p className="text-green-700 mt-2">A local tech will call you within 30 minutes during business hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-semibold">Book a service</h3>
      <input
        type="text"
        placeholder="Your name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full border rounded px-3 py-2"
        required
      />
      <input
        type="tel"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className="w-full border rounded px-3 py-2"
        required
      />
      <select
        value={form.service}
        onChange={(e) => setForm({ ...form, service: e.target.value })}
        className="w-full border rounded px-3 py-2"
      >
        <option>Garage Door Repair</option>
        <option>AC / HVAC Repair</option>
        <option>Water Heater</option>
        <option>Roof Repair</option>
      </select>
      <input
        type="text"
        placeholder="Address / ZIP"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        className="w-full border rounded px-3 py-2"
        required
      />
      <textarea
        placeholder="Describe the issue"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="w-full border rounded px-3 py-2"
        rows={3}
      />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Request Service
      </button>
    </form>
  );
}
