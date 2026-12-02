import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { OrderRecord } from '../types';

type PaymentMethod = 'upi' | 'card' | 'cod';

export const ShoppingCartCheckoutPage: React.FC = () => {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    placeNewOrder,
    validateCoupon,
    currentUser,
  } = useApp();

  const [fullName, setFullName] = useState(currentUser?.name ?? 'Meera Nair');
  const [phone, setPhone] = useState(currentUser?.phone ?? '+91 98201 44512');
  const [address, setAddress] = useState(
    'Flat 402, Magnolia Heights, Pali Hill, Bandra West, Mumbai 400050'
  );
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const deliveryCharge = cartItems.length > 0 ? 40 : 0;
  const gstAmount = Math.round(cartSubtotal * 0.05);
  const discountAmount = appliedCoupon === 'SWEET20' ? Math.round(cartSubtotal * 0.2) : 0;
  const total = Math.max(0, cartSubtotal + deliveryCharge + gstAmount - discountAmount);

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    const res = await validateCoupon(code, cartSubtotal);
    if (res.valid) {
      setAppliedCoupon('SWEET20');
      setCouponError(null);
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid code. Try SWEET20 for 20% off!');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0 || submitting) return;
    setSubmitting(true);
    try {
      const order = await placeNewOrder({
        customerName: fullName,
        phone,
        deliveryAddress: address,
        paymentMethod,
        couponCode: appliedCoupon,
        fallbackTotal: total,
      });
      setConfirmedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-gutter-lg py-10">
      <div className="mb-gutter-xl">
        <span className="font-body text-body-md text-accent-deep italic">
          Almost Ready to Enjoy
        </span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
          Your Dessert Bag &amp; Checkout
        </h1>
      </div>

      {confirmedOrder ? (
        <div className="max-w-xl mx-auto bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant shadow-sm text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
            <span className="material-symbols-outlined text-display-md-mobile">check_circle</span>
          </div>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Sweetness is on the Way!
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Thank you, {confirmedOrder.customerName}! Order{' '}
            <span className="font-mono text-mono-sm text-on-surface">{confirmedOrder.id}</span> is being freshly packed and will arrive in 25–30 minutes.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/"
              className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
            >
              Back to Home
            </Link>
            <Link
              to="/profile"
              className="px-6 py-3 rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-lg"
            >
              Track in Profile
            </Link>
          </div>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="max-w-xl mx-auto bg-surface-container-lowest rounded-xl p-gutter-xl border border-outline-variant shadow-sm text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-container text-accent-deep flex items-center justify-center">
            <span className="material-symbols-outlined text-display-md-mobile">shopping_bag</span>
          </div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Your Dessert Box is Empty
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your dessert box is empty—let&apos;s add something sweet!
          </p>
          <Link
            to="/menu"
            className="px-6 py-3 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg"
          >
            Explore Our Menu
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left Column: Cart Items + Customer & Delivery Details */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm">
              <h2 className="font-headline text-headline-sm text-on-surface mb-4">
                Selected Treats ({cartCount})
              </h2>
              <div className="divide-y divide-secondary-container">
                {cartItems.map((item) => (
                  <div
                    key={item.cartKey}
                    className="py-4 flex flex-wrap sm:flex-nowrap items-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-20 h-20 rounded-md object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-title text-title-md text-on-surface hover:text-accent-deep"
                      >
                        {item.name}
                      </Link>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.subtitle}
                      </p>
                      <span className="font-title text-title-sm text-accent-deep tabular-nums">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-outline-variant">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="font-title text-on-surface px-1"
                        >
                          -
                        </button>
                        <span className="font-label text-label-md tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="font-title text-on-surface px-1"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-on-surface-variant hover:text-error"
                      >
                        <span className="material-symbols-outlined text-title-md">
                          delete_outline
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Delivery Details */}
            <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-on-surface">
                Delivery Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">Phone Number</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface tabular-nums focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Delivery Address</span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm flex flex-col gap-5">
              <h2 className="font-headline text-headline-sm text-on-surface">Order Summary</h2>

              {/* Coupon Code */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (try SWEET20)"
                  className="flex-1 rounded-full bg-surface border border-outline-variant px-4 py-2 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-accent hover:text-on-accent transition-colors"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <p className="font-body text-body-sm text-success">
                  {appliedCoupon} applied! ₹{discountAmount.toLocaleString('en-IN')} saved.
                </p>
              )}
              {couponError && (
                <p className="font-body text-body-sm text-error">{couponError}</p>
              )}

              {/* Breakdown */}
              <div className="flex flex-col gap-2.5 pt-3 border-t border-secondary-container text-body-md">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-title text-title-sm text-on-surface tabular-nums">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Delivery Charge</span>
                  <span className="font-title text-title-sm text-on-surface tabular-nums">
                    ₹{deliveryCharge.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Taxes (5% GST)</span>
                  <span className="font-title text-title-sm text-on-surface tabular-nums">
                    ₹{gstAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Sweet Club Discount (20%)</span>
                    <span className="font-title text-title-sm tabular-nums">
                      -₹{discountAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-outline-variant">
                  <span className="font-title text-title-lg text-on-surface">Total</span>
                  <span className="font-headline text-headline-md text-accent-deep tabular-nums">
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="flex flex-col gap-2.5 pt-2">
                <span className="font-label text-label-md text-on-surface">Payment Method</span>
                {[
                  {
                    id: 'upi' as const,
                    icon: 'qr_code_2',
                    label: 'UPI (GPay, PhonePe, Paytm)',
                  },
                  {
                    id: 'card' as const,
                    icon: 'credit_card',
                    label: 'Credit / Debit Card',
                  },
                  {
                    id: 'cod' as const,
                    icon: 'payments',
                    label: 'Cash on Delivery',
                  },
                ].map((method) => {
                  const selected = paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer transition-colors ${
                        selected
                          ? 'bg-primary-container/50 border-accent-deep'
                          : 'bg-surface border-outline-variant'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pay"
                        checked={selected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="text-accent-deep focus:ring-accent-deep"
                      />
                      <span
                        className={`material-symbols-outlined ${
                          selected ? 'text-accent-deep' : 'text-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {method.icon}
                      </span>
                      <span className="font-body text-body-md text-on-surface">
                        {method.label}
                      </span>
                    </label>
                  );
                })}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity tabular-nums"
              >
                Place Order · ₹{total.toLocaleString('en-IN')}
              </button>
            </section>
          </div>
        </form>
      )}
    </div>
  );
};
