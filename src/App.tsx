import { useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../lib/products';
import {
  fetchStoreClient,
  fetchStoreProducts,
  StoreClient,
  StoreProduct,
  StoreVariant,
} from '../lib/supabase';
import { AccountModal } from './components/AccountModal';
import { CartDrawer } from './components/CartDrawer';
import { EditorialPages } from './components/EditorialPages';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { NavigationDrawer } from './components/NavigationDrawer';
import { ProductPage } from './components/ProductPage';
import { ShopAllPage } from './components/ShopAllPage';
import { AppPage, CartItem } from './types/store';

const CART_STORAGE_KEY = 'fake-friends-bag-v3';
const PROFILE_STORAGE_KEY = 'fake-friends-profile-v2';

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialProfile(): { name: string; phone: string; address: string } {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return { name: '', phone: '', address: '' };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      phone: typeof parsed?.phone === 'string' ? parsed.phone : '',
      address: typeof parsed?.address === 'string' ? parsed.address : '',
    };
  } catch {
    return { name: '', phone: '', address: '' };
  }
}

export default function App() {
  const [client, setClient] = useState<StoreClient | null>(null);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState<AppPage>({ view: 'home' });

  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [profile, setProfile] = useState(readInitialProfile);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadStoreData() {
      setIsLoading(true);
      try {
        const fetchedClient = await fetchStoreClient();
        if (!active) return;

        setClient(fetchedClient);

        if (fetchedClient?.id) {
          const fetchedProducts = await fetchStoreProducts(fetchedClient.id);
          if (!active) return;
          setProducts(fetchedProducts.length > 0 ? fetchedProducts : PRODUCTS);
        } else {
          setProducts(PRODUCTS);
        }
      } catch (err) {
        console.error('Failed to initialize storefront:', err);
        if (active) setProducts(PRODUCTS);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadStoreData();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const navigate = (nextPage: AppPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((p) => p.category).filter(Boolean))
      ),
    [products]
  );

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    product: StoreProduct,
    variant: StoreVariant | null,
    quantity = 1
  ) => {
    const variantId = variant ? variant.id : null;
    setCart((prev) => {
      const idx = prev.findIndex(
        (entry) =>
          entry.product.id === product.id &&
          (entry.variant ? entry.variant.id : null) === variantId
      );
      if (idx > -1) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + quantity } : entry
        );
      }
      return [...prev, { product, variant, quantity }];
    });
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string | null,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId &&
          (entry.variant ? entry.variant.id : null) === variantId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string | null) => {
    setCart((prev) =>
      prev.filter(
        (entry) =>
          !(
            entry.product.id === productId &&
            (entry.variant ? entry.variant.id : null) === variantId
          )
      )
    );
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header
        cartCount={totalBagCount}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onGoHome={() => navigate({ view: 'home' })}
      />

      <main className="flex-1">
        {page.view === 'home' && (
          <HomePage
            products={products}
            isLoading={isLoading}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {page.view === 'shop' && (
          <ShopAllPage
            products={products}
            initialCategory={page.category}
            isLoading={isLoading}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {page.view === 'product' && (
          <ProductPage
            slug={page.slug}
            clientId={client?.id ?? null}
            allProducts={products}
            isCatalogLoading={isLoading}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {(page.view === 'community' ||
          page.view === 'about' ||
          page.view === 'support') && (
          <EditorialPages page={page} onNavigate={navigate} />
        )}
      </main>

      <Footer clientId={client?.id ?? null} onNavigate={navigate} />

      <NavigationDrawer
        isOpen={isMenuOpen}
        categories={categories}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={navigate}
      />

      <AccountModal
        isOpen={isAccountOpen}
        customerName={profile.name}
        phone={profile.phone}
        address={profile.address}
        onSaveProfile={(name, phone, address) =>
          setProfile({ name, phone, address })
        }
        onClose={() => setIsAccountOpen(false)}
        onOpenSupport={() => navigate({ view: 'support', section: 'whatsapp' })}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        client={client}
        defaultName={profile.name}
        defaultPhone={profile.phone}
        defaultAddress={profile.address}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
