import { useEffect, useState } from 'react';
import { apiFetch } from '../api/client.js';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  const [notice, setNotice] = useState(null);

  const load = () =>
    apiFetch('/bookings')
      .then(setBookings)
      .catch((err) => setError(err.message));

  useEffect(() => {
    load();
  }, []);

  async function handleCancel(booking) {
    setError(null);
    setNotice(null);
    try {
      const result = await apiFetch(`/bookings/${booking.id}/cancel`, { method: 'POST' });
      // FR-07: only a successful refund has a reference worth giving the passenger. A failed refund
      // still cancels the booking (the server records the failed attempt), so say that plainly.
      setNotice(
        result.refundStatus === 'success'
          ? `Booking ${result.pnr} cancelled. Refund reference: ${result.refundReference}`
          : `Booking ${result.pnr} cancelled. The refund could not be completed; it has been recorded for follow-up.`
      );
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>My bookings</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {notice && <p className="success" role="status">{notice}</p>}
      {bookings.length === 0 && !error && <p>No bookings yet.</p>}
      {bookings.length > 0 && (
        <div className="table-wrap">
        <table>
          <caption className="sr-only">Your bookings</caption>
          <thead>
            <tr>
              <th scope="col">PNR</th>
              <th scope="col">Train</th>
              <th scope="col">Seat</th>
              <th scope="col">Fare</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.pnr}</td>
                <td>
                  {b.train_number} ({b.origin} → {b.destination})
                </td>
                <td>{b.seat_number}</td>
                <td>{b.fare}</td>
                <td>
                  <span className={`badge badge-${b.status}`}>{b.status}</span>
                  {b.refund_reference && (
                    <span className="refund-ref">Refund {b.refund_reference}</span>
                  )}
                </td>
                <td>
                  {b.status === 'confirmed' && (
                    <button type="button" className="btn-danger" onClick={() => handleCancel(b)} aria-label={`Cancel booking ${b.pnr}`}>
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </div>
  );
}
