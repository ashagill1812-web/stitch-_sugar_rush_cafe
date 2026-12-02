import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';

export const CustomerProfilePage: React.FC = () => {
  const {
    currentUser,
    logoutUser,
    orders,
    reservations,
    products,
    wishlistIds,
    addToCart,
    toggleWishlist,
  } = useApp();
  const navigate = useNavigate();

  const profile = currentUser ?? {
    id: 'guest',
    name: 'Meera Nair',
    email: 'meera@example.com',
    phone: '+91 98201 44512',
    tier: 'Sweet Club Gold',
    totalOrders: 12,
    totalSpent: 8420,
    addresses: [
      'Home: Flat 402, Magnolia Heights, Bandra West, Mumbai',
      'Studio: 18th Road, Khar West, Mumbai',
    ],
    avatar: IMAGES.meeraAvatar,
  };

  const userOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase() === profile.name.toLowerCase() ||
      o.id === '#SRC-1042' ||
      o.id === '#SRC-1019'
  );
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Delivered' || status === 'Confirmed') {
      return 'bg-success-container text-on-success-container';
    }
    if (status === 'Baking') {
      return 'bg-warning-container text-on-warning-container';
    }
    return 'bg-primary-container text-on-primary-container';
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Profile Sidebar */}
        <aside className="lg:col-span-4 bg-surface-container-lowest rounded-xl p-gutter-lg border border-outline-variant shadow-sm flex flex-col gap-5">
          <div className="flex items-center gap-4">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline text-headline-sm border-2 border-primary">
                {profile.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
            )}
            <div>
              <h1 className="font-headline text-headline-sm text-on-surface">{profile.name}</h1>
              <p className="font-body text-body-sm text-on-surface-variant">{profile.email}</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                {profile.tier}
              </span>
            </div>
          </div>

          <div className="border-t border-secondary-container pt-4 flex flex-col gap-2 text-body-sm">
            <p className="font-label text-label-md text-on-surface">Personal Info</p>
            <p className="text-on-surface-variant tabular-nums">{profile.phone}</p>
            <p className="font-label text-label-md text-on-surface mt-2">Saved Addresses</p>
            {profile.addresses.map((addr) => (
              <p key={addr} className="text-on-surface-variant">
                {addr}
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2.5 rounded-full border border-outline-variant text-center font-label text-label-md text-accent-deep hover:bg-primary-container transition-colors"
          >
            Log Out
          </button>
        </aside>

        {/* Main Account Sections */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Order History */}
          <section className="bg-surface-container-lowest rounded-xl p-gutter-lg border border-outline-variant shadow-sm">
            <h2 className="font-headline text-headline-sm text-on-surface mb-4">Order History</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary-container border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-3 font-label text-label-md text-on-surface">Order ID</th>
                    <th className="px-4 py-3 font-label text-label-md text-on-surface">Items</th>
                    <th className="px-4 py-3 font-label text-label-md text-on-surface">Total</th>
                    <th className="px-4 py-3 font-label text-label-md text-on-surface">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-container">
                  {userOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-4 py-3 font-mono text-mono-sm tabular-nums">{order.id}</td>
                      <td className="px-4 py-3 font-body text-body-sm">{order.itemsSummary}</td>
                      <td className="px-4 py-3 font-title text-title-sm tabular-nums">
                        ₹{order.total.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${getStatusBadge(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Reservation History */}
          <section className="bg-surface-container-lowest rounded-xl p-gutter-lg border border-outline-variant shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline text-headline-sm text-on-surface">Table Reservations</h2>
              <Link
                to="/reservation"
                className="font-label text-label-md text-accent-deep hover:underline"
              >
                + New Booking
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reservations.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-lg bg-surface border border-outline-variant flex flex-col gap-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-mono-sm text-on-surface">{res.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                      {res.status}
                    </span>
                  </div>
                  <p className="font-title text-title-sm text-on-surface mt-1 tabular-nums">
                    {res.date} · {res.timeSlot}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {res.guests} · {res.specialRequests || 'Window Booth'}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Wishlist */}
          <section className="bg-surface-container-lowest rounded-xl p-gutter-lg border border-outline-variant shadow-sm">
            <h2 className="font-headline text-headline-sm text-on-surface mb-4">
              My Sweet Wishlist
            </h2>
            {wishlistProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlistProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-surface border border-outline-variant"
                  >
                    <Link to={`/product/${item.id}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-16 h-16 rounded-md object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.id}`}
                        className="font-title text-title-sm text-on-surface hover:text-accent-deep block truncate"
                      >
                        {item.name}
                      </Link>
                      <span className="font-body text-body-sm text-accent-deep tabular-nums">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            cartKey: `${item.id}::${item.portionOptions[0]?.label ?? 'Standard'}`,
                            productId: item.id,
                            name: item.name,
                            subtitle: `${item.portionOptions[0]?.label ?? 'Standard'} · Pure Veg`,
                            price: item.price,
                            image: item.image,
                            alt: item.alt,
                          });
                        }}
                        className="px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-accent hover:text-on-accent transition-colors"
                      >
                        Order
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="p-1.5 text-on-surface-variant hover:text-error"
                      >
                        <span className="material-symbols-outlined text-title-sm">close</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-body text-body-sm text-on-surface-variant">
                Your wishlist is empty—tap the heart icon on any dessert in{' '}
                <Link to="/menu" className="text-accent-deep underline">
                  Our Menu
                </Link>{' '}
                to save your favourites!
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
