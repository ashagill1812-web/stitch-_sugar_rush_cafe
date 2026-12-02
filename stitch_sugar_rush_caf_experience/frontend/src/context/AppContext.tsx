import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest, getStoredToken, setStoredToken } from '../api/client';
import {
  INITIAL_CART_ITEMS,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_RESERVATIONS,
} from '../data/mockData';
import {
  CartItem,
  CustomerRecord,
  OrderRecord,
  OrderStatus,
  Product,
  ReservationRecord,
} from '../types';

const CART_STORAGE_KEY = 'sugar_rush_cart';

interface PlaceOrderInput {
  customerName: string;
  phone: string;
  deliveryAddress: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  couponCode?: string | null;
  fallbackTotal: number;
}

interface AppContextValue {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateCartQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => Promise<void>;
  orders: OrderRecord[];
  placeNewOrder: (input: PlaceOrderInput) => Promise<OrderRecord>;
  validateCoupon: (code: string, subtotal: number) => Promise<{ valid: boolean; discountAmount: number }>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  reservations: ReservationRecord[];
  addReservation: (res: Omit<ReservationRecord, 'id' | 'status'>) => Promise<ReservationRecord>;
  customers: CustomerRecord[];
  currentUser: CustomerRecord | null;
  loginWithCredentials: (email: string, password: string) => Promise<void>;
  registerAccount: (name: string, email: string, password: string) => Promise<void>;
  demoLogin: () => Promise<void>;
  logoutUser: () => void;
  subscribeNewsletter: (email: string) => Promise<string>;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read issues and fall back to default items.
  }
  return INITIAL_CART_ITEMS;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'cloud-berry-souffle-pancakes',
    'berry-bliss-belgian-waffle',
  ]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [reservations, setReservations] = useState<ReservationRecord[]>(INITIAL_RESERVATIONS);
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [currentUser, setCurrentUser] = useState<CustomerRecord | null>(INITIAL_CUSTOMERS[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors.
    }
  }, [cartItems]);

  useEffect(() => {
    let active = true;

    async function hydrateFromBackend() {
      try {
        const [
          fetchedProducts,
          fetchedOrders,
          fetchedReservations,
          fetchedCustomers,
          fetchedWishlist,
        ] = await Promise.all([
          apiRequest<Product[]>('/api/products'),
          apiRequest<OrderRecord[]>('/api/orders'),
          apiRequest<ReservationRecord[]>('/api/reservations'),
          apiRequest<CustomerRecord[]>('/api/customers'),
          apiRequest<{ productIds: string[] }>('/api/wishlist'),
        ]);

        if (!active) return;
        setProducts(fetchedProducts);
        setOrders(fetchedOrders);
        setReservations(fetchedReservations);
        setCustomers(fetchedCustomers);
        setWishlistIds(fetchedWishlist.productIds);

        if (getStoredToken()) {
          const me = await apiRequest<{ user: CustomerRecord }>('/api/auth/me').catch(() => null);
          if (active && me?.user) {
            setCurrentUser(me.user);
          }
        }
      } catch {
        // Backend not started yet; keep seeded fallback data seamlessly.
      }
    }

    void hydrateFromBackend();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    const qtyToAdd = item.quantity ?? 1;
    setCartItems((prev) => {
      const existing = prev.find((c) => c.cartKey === item.cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === item.cartKey ? { ...c, quantity: c.quantity + qtyToAdd } : c
        );
      }
      return [...prev, { ...item, quantity: qtyToAdd }];
    });
    showToast(`Added ${item.name} to your dessert bag!`);
  };

  const updateCartQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => setCartItems([]);

  const toggleWishlist = async (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    try {
      const result = await apiRequest<{ productIds: string[] }>('/api/wishlist/toggle', {
        method: 'POST',
        body: JSON.stringify({ productId }),
      });
      setWishlistIds(result.productIds);
    } catch {
      // Optimistic state already updated.
    }
  };

  const validateCoupon = async (code: string, subtotal: number) => {
    try {
      const result = await apiRequest<{ valid: boolean; discountAmount: number }>(
        '/api/orders/validate-coupon',
        {
          method: 'POST',
          body: JSON.stringify({ code, subtotal }),
        }
      );
      return { valid: result.valid, discountAmount: result.discountAmount };
    } catch {
      const normalized = code.trim().toUpperCase();
      if (normalized === 'SWEET20') {
        return { valid: true, discountAmount: Math.round(subtotal * 0.2) };
      }
      return { valid: false, discountAmount: 0 };
    }
  };

  const placeNewOrder = async (input: PlaceOrderInput): Promise<OrderRecord> => {
    try {
      const created = await apiRequest<OrderRecord>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          customerName: input.customerName,
          phone: input.phone,
          deliveryAddress: input.deliveryAddress,
          paymentMethod: input.paymentMethod,
          couponCode: input.couponCode ?? null,
          items: cartItems.map((item) => ({
            productId: item.productId,
            name: item.name,
            subtitle: item.subtitle,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });
      setOrders((prev) => [created, ...prev]);
      clearCart();
      return created;
    } catch {
      const nextNum = 1049 + orders.length;
      const summary =
        cartItems.map((c) => `${c.name}${c.quantity > 1 ? ` ×${c.quantity}` : ''}`).join(', ') ||
        'Assorted Desserts';
      const fallbackOrder: OrderRecord = {
        id: `#SRC-${nextNum}`,
        customerName: input.customerName || 'Guest',
        itemsSummary: summary,
        total: input.fallbackTotal,
        status: 'Baking',
        date: 'Today',
      };
      setOrders((prev) => [fallbackOrder, ...prev]);
      clearCart();
      return fallbackOrder;
    }
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    try {
      const updated = await apiRequest<OrderRecord>(
        `/api/orders/${encodeURIComponent(orderId)}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        }
      );
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch {
      // Optimistic state already updated.
    }
    showToast(`Order ${orderId} updated to ${status}`);
  };

  const addReservation = async (
    res: Omit<ReservationRecord, 'id' | 'status'>
  ): Promise<ReservationRecord> => {
    try {
      const created = await apiRequest<ReservationRecord>('/api/reservations', {
        method: 'POST',
        body: JSON.stringify(res),
      });
      setReservations((prev) => [created, ...prev]);
      return created;
    } catch {
      const nextNum = 885 + reservations.length;
      const fallbackRes: ReservationRecord = {
        ...res,
        id: `#RES-${nextNum}`,
        status: 'Confirmed',
      };
      setReservations((prev) => [fallbackRes, ...prev]);
      return fallbackRes;
    }
  };

  const addProduct = async (product: Omit<Product, 'id'>) => {
    try {
      const created = await apiRequest<Product>('/api/products', {
        method: 'POST',
        body: JSON.stringify(product),
      });
      setProducts((prev) => [created, ...prev]);
      showToast(`Added "${created.name}" to the menu!`);
    } catch {
      const slug = `${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
      setProducts((prev) => [{ ...product, id: slug }, ...prev]);
      showToast(`Added "${product.name}" to the menu!`);
    }
  };

  const updateProduct = async (updated: Product) => {
    try {
      const saved = await apiRequest<Product>(`/api/products/${encodeURIComponent(updated.id)}`, {
        method: 'PUT',
        body: JSON.stringify(updated),
      });
      setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      showToast(`Updated "${saved.name}"`);
    } catch {
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      showToast(`Updated "${updated.name}"`);
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    try {
      await apiRequest<void>(`/api/products/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Optimistic removal applied.
    }
    showToast('Removed dessert item from menu.');
  };

  const loginWithCredentials = async (email: string, password: string) => {
    const data = await apiRequest<{ token: string; user: CustomerRecord }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(data.token);
    setCurrentUser(data.user);
    showToast(`Welcome back, ${data.user.name}!`);
  };

  const registerAccount = async (name: string, email: string, password: string) => {
    const data = await apiRequest<{ token: string; user: CustomerRecord }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    setStoredToken(data.token);
    setCurrentUser(data.user);
    setCustomers((prev) => [...prev, data.user]);
    showToast(`Welcome to Sugar Rush Café, ${data.user.name}!`);
  };

  const demoLogin = async () => {
    try {
      const data = await apiRequest<{ token: string; user: CustomerRecord }>('/api/auth/demo', {
        method: 'POST',
      });
      setStoredToken(data.token);
      setCurrentUser(data.user);
      showToast(`Welcome back, ${data.user.name}!`);
    } catch {
      setCurrentUser(INITIAL_CUSTOMERS[0]);
      showToast('Welcome back to Sugar Rush Café!');
    }
  };

  const logoutUser = () => {
    setStoredToken(null);
    setCurrentUser(null);
    showToast('Signed out cleanly.');
  };

  const subscribeNewsletter = async (email: string): Promise<string> => {
    try {
      const result = await apiRequest<{ message: string }>('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      return result.message;
    } catch {
      return 'Welcome to the Sweet Club! Check your inbox for your 15% off treat.';
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cartItems,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        wishlistIds,
        toggleWishlist,
        orders,
        placeNewOrder,
        validateCoupon,
        updateOrderStatus,
        reservations,
        addReservation,
        customers,
        currentUser,
        loginWithCredentials,
        registerAccount,
        demoLogin,
        logoutUser,
        subscribeNewsletter,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
};
