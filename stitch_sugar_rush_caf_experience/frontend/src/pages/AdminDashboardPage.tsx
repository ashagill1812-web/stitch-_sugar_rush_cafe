import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IMAGES, MENU_CATEGORIES } from '../data/mockData';
import { MenuCategory, OrderStatus, Product } from '../types';

type AdminPanel = 'overview' | 'menu' | 'orders' | 'reservations' | 'customers';

const NAV_ITEMS: { id: AdminPanel; icon: string; label: string }[] = [
  { id: 'overview', icon: 'dashboard', label: 'Overview' },
  { id: 'menu', icon: 'restaurant_menu', label: 'Manage Menu' },
  { id: 'orders', icon: 'receipt_long', label: 'Orders' },
  { id: 'reservations', icon: 'event_seat', label: 'Reservations' },
  { id: 'customers', icon: 'group', label: 'Customers' },
];

const SALES_BARS = [
  { day: 'Mon', height: 'h-20', color: 'bg-primary-container', amount: '₹42,400' },
  { day: 'Tue', height: 'h-24', color: 'bg-primary-container', amount: '₹48,900' },
  { day: 'Wed', height: 'h-28', color: 'bg-primary', amount: '₹58,200' },
  { day: 'Thu', height: 'h-24', color: 'bg-primary', amount: '₹51,600' },
  { day: 'Fri', height: 'h-32', color: 'bg-accent', amount: '₹76,400' },
  { day: 'Sat', height: 'h-40', color: 'bg-accent-deep', amount: '₹1,12,800', active: true },
  { day: 'Sun', height: 'h-36', color: 'bg-accent', amount: '₹92,600' },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    reservations,
    customers,
    toastMessage,
  } = useApp();

  const [activePanel, setActivePanel] = useState<AdminPanel>('overview');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<MenuCategory>('Cakes');
  const [formPrice, setFormPrice] = useState('320');
  const [formDesc, setFormDesc] = useState('');

  const availableCategories = MENU_CATEGORIES.filter((c): c is MenuCategory => c !== 'All');

  const openAddModal = () => {
    setActivePanel('menu');
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Cakes');
    setFormPrice('320');
    setFormDesc('');
    setShowAddForm(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(String(product.price));
    setFormDesc(product.shortDescription);
    setShowAddForm(true);
  };

  const handleSaveDessert = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(50, Number(formPrice) || 250);
    if (editingProduct) {
      await updateProduct({
        ...editingProduct,
        name: formName.trim(),
        category: formCategory,
        price: numericPrice,
        shortDescription: formDesc.trim() || editingProduct.shortDescription,
      });
    } else {
      await addProduct({
        name: formName.trim(),
        category: formCategory,
        price: numericPrice,
        rating: 4.9,
        reviewCount: 1,
        shortDescription:
          formDesc.trim() || 'Freshly prepared small-batch dessert from our kitchen.',
        fullDescription:
          formDesc.trim() ||
          'Handcrafted daily in small batches with pure butter and organic berries.',
        image: IMAGES.shortcake,
        alt: formName.trim(),
        badge: 'New',
        badgeVariant: 'primary',
        isVeg: true,
        isEggless: true,
        ingredients: 'Pastry flour, cultured butter, Madagascar vanilla, organic fruit.',
        allergens: 'Contains dairy and wheat gluten.',
        portionOptions: [{ label: 'Standard Serving', price: numericPrice }],
        addons: [{ id: 'berry-compote', label: 'Extra Berry Compote', price: 60 }],
      });
    }
    setShowAddForm(false);
    setEditingProduct(null);
  };

  const getOrderBadgeStyle = (status: OrderStatus) => {
    if (status === 'Delivered') return 'bg-success-container text-on-success-container';
    if (status === 'Baking') return 'bg-warning-container text-on-warning-container';
    return 'bg-primary-container text-on-primary-container';
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-surface-container-lowest border-b lg:border-b-0 lg:border-r border-outline-variant p-gutter-lg flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-accent-deep icon-filled">cake</span>
            </div>
            <div>
              <span className="font-headline text-title-lg text-on-surface block leading-none">
                Sugar Rush
              </span>
              <span className="font-label text-label-sm text-accent-deep">Admin Portal</span>
            </div>
          </Link>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto" aria-label="Admin navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePanel === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePanel(item.id)}
                  className={
                    isActive
                      ? 'flex items-center gap-3 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md whitespace-nowrap transition-colors'
                      : 'flex items-center gap-3 px-4 py-2.5 rounded-full text-on-surface hover:bg-secondary-container font-label text-label-md whitespace-nowrap transition-colors'
                  }
                >
                  <span className="material-symbols-outlined text-title-md">{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <Link
          to="/"
          className="hidden lg:inline-flex items-center gap-2 text-body-sm text-on-surface-variant hover:text-accent-deep"
        >
          <span className="material-symbols-outlined text-title-md">storefront</span>
          <span>View Live Storefront</span>
        </Link>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 p-4 sm:p-gutter-xl flex flex-col gap-gutter-xl">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Café Operations Overview
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Bandra West Flagship · Live Today
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-md"
            >
              <span className="material-symbols-outlined text-title-md">storefront</span>
              <span>Storefront</span>
            </Link>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-md shadow-sm hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md">add</span>
              <span>Add Dessert Item</span>
            </button>
          </div>
        </header>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          <div className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm">
            <span className="font-label text-label-md text-on-surface-variant">Total Orders</span>
            <p className="font-headline text-headline-md text-on-surface mt-1 tabular-nums">
              {(1477 + orders.length).toLocaleString('en-IN')}
            </p>
            <span className="font-body text-body-sm text-success">+14% this week</span>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm">
            <span className="font-label text-label-md text-on-surface-variant">Total Revenue</span>
            <p className="font-headline text-headline-md text-accent-deep mt-1 tabular-nums">
              ₹4,82,900
            </p>
            <span className="font-body text-body-sm text-success">+18.4% vs last month</span>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Active Reservations
            </span>
            <p className="font-headline text-headline-md text-on-surface mt-1 tabular-nums">
              {22 + reservations.length}
            </p>
            <span className="font-body text-body-sm text-on-surface-variant">
              86 guests booked today
            </span>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant shadow-sm">
            <span className="font-label text-label-md text-on-surface-variant">
              Happy Customers
            </span>
            <p className="font-headline text-headline-md text-on-surface mt-1 tabular-nums">
              3,940
            </p>
            <span className="font-body text-body-sm text-accent-deep">4.9 ★ avg rating</span>
          </div>
        </section>

        {/* Overview Panel */}
        {activePanel === 'overview' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
            <section className="xl:col-span-5 bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Weekly Sales Analytics
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant mb-6">
                  Daily dessert revenue (₹)
                </p>
              </div>
              <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4 border-b border-secondary-container">
                {SALES_BARS.map((bar) => (
                  <div key={bar.day} className="flex flex-col items-center gap-2 group" title={bar.amount}>
                    <div className={`w-full ${bar.color} rounded-t-md ${bar.height} transition-opacity group-hover:opacity-85`} />
                    <span
                      className={`font-label text-label-sm ${
                        bar.active ? 'text-on-surface font-semibold' : 'text-on-surface-variant'
                      }`}
                    >
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="xl:col-span-7 bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm">
              <h2 className="font-headline text-headline-sm text-on-surface mb-4">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-secondary-container border-b border-outline-variant">
                    <tr>
                      <th className="px-4 py-2.5 font-label text-label-md">Order</th>
                      <th className="px-4 py-2.5 font-label text-label-md">Customer</th>
                      <th className="px-4 py-2.5 font-label text-label-md">Amount</th>
                      <th className="px-4 py-2.5 font-label text-label-md">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-secondary-container">
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id}>
                        <td className="px-4 py-3 font-mono text-mono-sm tabular-nums">{order.id}</td>
                        <td className="px-4 py-3 font-body text-body-sm">{order.customerName}</td>
                        <td className="px-4 py-3 font-title text-title-sm tabular-nums">
                          ₹{order.total.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${getOrderBadgeStyle(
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
          </div>
        )}

        {/* Manage Menu Panel */}
        {activePanel === 'menu' && (
          <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Manage Menu Items ({products.length})
                </h2>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Add, edit, or remove café products
                </span>
              </div>
              <button
                type="button"
                onClick={openAddModal}
                className="self-start sm:self-auto px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md"
              >
                + New Dessert
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleSaveDessert}
                className="bg-surface rounded-lg p-4 border border-outline-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end"
              >
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">Dessert Name</span>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Strawberry Tart"
                    className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-sm"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">Category</span>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as MenuCategory)}
                    className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-sm"
                  >
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">Price (₹)</span>
                  <input
                    type="number"
                    required
                    min={50}
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-sm tabular-nums"
                  />
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-sm"
                  >
                    {editingProduct ? 'Save Changes' : 'Add Item'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProduct(null);
                    }}
                    className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest font-label text-label-sm"
                  >
                    Cancel
                  </button>
                </div>
                <label className="flex flex-col gap-1 sm:col-span-2 lg:col-span-4">
                  <span className="font-label text-label-sm text-on-surface">Short Description</span>
                  <input
                    type="text"
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Fluffy sponge, fresh Mahabaleshwar berries & whipped cream."
                    className="rounded-md bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-sm"
                  />
                </label>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary-container border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-2.5 font-label text-label-md">Product</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Category</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Price</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-container">
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="px-4 py-3 font-title text-title-sm">{product.name}</td>
                      <td className="px-4 py-3 font-body text-body-sm">{product.category}</td>
                      <td className="px-4 py-3 font-title text-title-sm tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm hover:bg-primary transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          className="px-3 py-1 rounded-full bg-error-container text-on-error-container font-label text-label-sm hover:opacity-85 transition-opacity"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Orders Management Panel */}
        {activePanel === 'orders' && (
          <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm">
            <h2 className="font-headline text-headline-sm text-on-surface mb-4">Manage Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary-container border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-2.5 font-label text-label-md">Order ID</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Customer</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Items</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Total</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-container">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-4 py-3 font-mono text-mono-sm tabular-nums">{order.id}</td>
                      <td className="px-4 py-3 font-body text-body-sm">{order.customerName}</td>
                      <td className="px-4 py-3 font-body text-body-sm text-on-surface-variant">
                        {order.itemsSummary}
                      </td>
                      <td className="px-4 py-3 font-title text-title-sm tabular-nums">
                        ₹{order.total.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Order status for ${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="rounded-full bg-surface border border-outline-variant px-3 py-1 text-body-sm"
                        >
                          <option value="Baking">Baking</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Reservations Panel */}
        {activePanel === 'reservations' && (
          <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm">
            <h2 className="font-headline text-headline-sm text-on-surface mb-4">
              Table Reservations
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary-container border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-2.5 font-label text-label-md">Reservation</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Guest</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Party</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Date &amp; Time</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-container">
                  {reservations.map((res) => (
                    <tr key={res.id}>
                      <td className="px-4 py-3 font-mono text-mono-sm tabular-nums">{res.id}</td>
                      <td className="px-4 py-3 font-body text-body-sm">{res.customerName}</td>
                      <td className="px-4 py-3 font-body text-body-sm">{res.guests}</td>
                      <td className="px-4 py-3 font-body text-body-sm tabular-nums">
                        {res.date} · {res.timeSlot}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                          {res.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Customers Panel */}
        {activePanel === 'customers' && (
          <section className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant shadow-sm">
            <h2 className="font-headline text-headline-sm text-on-surface mb-4">
              Customer Directory
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-secondary-container border-b border-outline-variant">
                  <tr>
                    <th className="px-4 py-2.5 font-label text-label-md">Customer</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Tier</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Orders</th>
                    <th className="px-4 py-2.5 font-label text-label-md">Lifetime Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-container">
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="px-4 py-3">
                        <p className="font-title text-title-sm text-on-surface">{c.name}</p>
                        <p className="font-body text-body-sm text-on-surface-variant">{c.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                          {c.tier}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-body text-body-sm tabular-nums">
                        {c.totalOrders} orders
                      </td>
                      <td className="px-4 py-3 font-title text-title-sm tabular-nums">
                        ₹{c.totalSpent.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-accent-deep text-on-accent-deep shadow-lg font-label text-label-md"
        >
          <span className="material-symbols-outlined text-title-md icon-filled">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
