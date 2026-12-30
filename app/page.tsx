import BookingForm from '@/components/BookingForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-blue-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Local Home Fix</h1>
        <p className="text-xl">Fast, reliable HVAC and garage door repair in high-demand areas.</p>
        <p className="mt-2 text-blue-100">Serving Fort Lauderdale, Phoenix, and growing metros where techs are scarce.</p>
      </header>

      <section className="max-w-4xl mx-auto py-12 px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Why this works</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Real demand: thousands of monthly searches, few providers</li>
              <li>✓ High ticket jobs ($250-600 average)</li>
              <li>✓ Local focus beats national brands on speed and trust</li>
              <li>✓ Simple booking, get paid faster</li>
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>Practical solution for a real gap. Deploy, list techs, start taking bookings.</p>
      </footer>
    </main>
  );
}
