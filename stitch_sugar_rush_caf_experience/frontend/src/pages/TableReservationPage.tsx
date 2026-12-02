import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';
import { ReservationRecord } from '../types';

export const TableReservationPage: React.FC = () => {
  const { addReservation } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState('2026-12-05');
  const [timeSlot, setTimeSlot] = useState('11:00 AM (Morning Brunch)');
  const [specialRequests, setSpecialRequests] = useState('');
  const [confirmedReservation, setConfirmedReservation] =
    useState<ReservationRecord | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const record = await addReservation({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      guests,
      date: formattedDate,
      timeSlot: timeSlot.split(' (')[0],
      specialRequests: specialRequests.trim() || 'Standard Booth',
    });
    setConfirmedReservation(record);
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-4 sm:px-gutter-lg py-12">
      {confirmedReservation ? (
        <div className="max-w-xl mx-auto bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant shadow-sm text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
            <span className="material-symbols-outlined text-display-md-mobile">
              event_available
            </span>
          </div>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Your Table is Reserved!
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            We can&apos;t wait to welcome you, {confirmedReservation.customerName}! Confirmation{' '}
            <span className="font-mono text-mono-sm text-on-surface">
              {confirmedReservation.id}
            </span>{' '}
            for {confirmedReservation.guests} on {confirmedReservation.date} at{' '}
            {confirmedReservation.timeSlot} has been sent to your email.
          </p>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
            >
              Preview Our Menu
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedReservation(null)}
              className="px-6 py-3 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-lg"
            >
              Book Another
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-body text-body-md text-accent-deep italic">
              Save Your Sweet Spot
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Reserve a Table
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Planning a cozy brunch, dessert date, or birthday celebration? Book your pastel booth in seconds and we will have your table waiting.
            </p>
            <div className="rounded-lg overflow-hidden border border-outline-variant shadow-sm mt-2">
              <img
                src={IMAGES.celebrationTable}
                alt="Celebration dessert table at Sugar Rush Café"
                className="w-full h-56 object-cover"
              />
            </div>
            <div className="bg-primary-container/50 rounded-lg p-4 border border-outline-variant flex items-center gap-3">
              <span className="material-symbols-outlined text-accent-deep">schedule</span>
              <span className="font-body text-body-sm text-on-surface">
                Open Daily 9:00 AM – 11:00 PM · Walk-ins always welcome!
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant shadow-sm flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Customer Name</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Email Address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Phone Number</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 44512"
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface tabular-nums focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Number of Guests
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8+ Celebration Group</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Date</span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface tabular-nums focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Time Slot</span>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface tabular-nums focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <option>11:00 AM (Morning Brunch)</option>
                    <option>4:00 PM (Afternoon High Tea)</option>
                    <option>7:30 PM (Evening Dessert)</option>
                    <option>9:00 PM (Late Sweet Craving)</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Special Requests</span>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Birthday candle on cake, window booth, eggless preference..."
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity mt-2"
              >
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
