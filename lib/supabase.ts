import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const CLIENT_SLUG = 'fake-friends';

const supabaseUrl = (
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL ||
  import.meta.env.VITE_SUPABASE_URL ||
  ''
).trim();

const supabaseAnonKey = (
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim();

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface StoreClient {
  id: string;
  slug: string;
  name: string;
  whatsapp: string;
}

export interface StoreVariant {
  id: string;
  client_id: string;
  product_id: string;
  size: string;
  color: string | null;
  sku: string | null;
  stock: number;
}

export interface StoreProduct {
  id: string;
  client_id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  price: number;
  images: string[];
  featured: boolean;
  limited?: boolean;
  active: boolean;
  created_at: string;
  sizes: string[];
  variants: StoreVariant[];
}

interface RawStoreProductRow {
  id: string;
  client_id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  price: number | string;
  images: string[] | null;
  featured: boolean | null;
  active: boolean | null;
  created_at: string;
  store_variants?: StoreVariant[] | null;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let cachedClient: StoreClient | null = null;
let clientFetchPromise: Promise<StoreClient | null> | null = null;

export async function fetchStoreClient(): Promise<StoreClient | null> {
  if (cachedClient) return cachedClient;
  if (clientFetchPromise) return clientFetchPromise;

  if (!supabase) {
    return null;
  }

  clientFetchPromise = (async () => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('id, slug, name, whatsapp')
        .eq('slug', CLIENT_SLUG)
        .maybeSingle();

      if (error) {
        console.error('Failed to load store client:', error);
        return null;
      }

      if (!data) {
        return null;
      }

      cachedClient = {
        id: String(data.id),
        slug: String(data.slug),
        name: String(data.name || 'Fake Friends'),
        whatsapp: String(data.whatsapp || ''),
      };
      return cachedClient;
    } catch (err) {
      console.error('Unexpected error loading store client:', err);
      return null;
    } finally {
      clientFetchPromise = null;
    }
  })();

  return clientFetchPromise;
}

function normalizeProductRow(row: RawStoreProductRow): StoreProduct {
  const rawVariants = Array.isArray(row.store_variants) ? row.store_variants : [];
  const variants: StoreVariant[] = rawVariants.map((v) => ({
    id: String(v.id),
    client_id: String(v.client_id),
    product_id: String(v.product_id),
    size: String(v.size || ''),
    color: v.color ? String(v.color) : null,
    sku: v.sku ? String(v.sku) : null,
    stock: Number(v.stock ?? 0),
  }));

  const slug = String(row.slug || row.id);
  const name = String(row.name || '');

  return {
    id: String(row.id),
    client_id: String(row.client_id),
    name,
    slug,
    description: row.description ? String(row.description) : null,
    category: String(row.category || 'All'),
    price: Number(row.price) || 0,
    images: Array.isArray(row.images) ? row.images.filter(Boolean) : [],
    featured: Boolean(row.featured),
    limited:
      slug.includes('limited') || name.toLowerCase().includes('limited edition'),
    active: row.active ?? true,
    created_at: String(row.created_at || ''),
    sizes: variants.map((v) => v.size),
    variants,
  };
}

export async function fetchStoreProducts(clientId: string): Promise<StoreProduct[]> {
  if (!supabase || !clientId) return [];

  try {
    const { data, error } = await supabase
      .from('store_products')
      .select(
        'id, client_id, name, slug, description, category, price, images, featured, active, created_at, store_variants(id, client_id, product_id, size, color, sku, stock)'
      )
      .eq('client_id', clientId)
      .eq('active', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch store_products:', error);
      return [];
    }

    if (!Array.isArray(data)) return [];
    return (data as unknown as RawStoreProductRow[]).map(normalizeProductRow);
  } catch (err) {
    console.error('Unexpected error fetching store_products:', err);
    return [];
  }
}

export async function fetchStoreProductBySlug(
  clientId: string,
  slug: string
): Promise<StoreProduct | null> {
  if (!supabase || !clientId || !slug) return null;

  try {
    const { data, error } = await supabase
      .from('store_products')
      .select(
        'id, client_id, name, slug, description, category, price, images, featured, active, created_at, store_variants(id, client_id, product_id, size, color, sku, stock)'
      )
      .eq('client_id', clientId)
      .eq('slug', slug)
      .eq('active', true)
      .maybeSingle();

    if (error) {
      console.error('Failed to fetch product by slug:', error);
      return null;
    }

    if (!data) return null;
    return normalizeProductRow(data as unknown as RawStoreProductRow);
  } catch (err) {
    console.error('Unexpected error fetching product by slug:', err);
    return null;
  }
}

export interface OrderItemPayload {
  variant_id: string | null;
  product_name: string;
  size: string | null;
  qty: number;
  unit_price: number;
}

export interface CreateOrderPayload {
  client_id: string;
  customer_name: string;
  phone: string;
  address?: string;
  total: number;
  items: OrderItemPayload[];
}

export async function createStoreOrder(payload: CreateOrderPayload): Promise<void> {
  if (!supabase) {
    console.error('Supabase client is not configured; skipping order insert.');
    return;
  }

  const orderId = crypto.randomUUID();

  try {
    const { error: orderError } = await supabase.from('store_orders').insert({
      id: orderId,
      client_id: payload.client_id,
      customer_name: payload.customer_name,
      email: null,
      phone: payload.phone,
      address: payload.address?.trim() ? payload.address.trim() : null,
      status: 'pending',
      total: payload.total,
    });

    if (orderError) {
      console.error('Failed to insert into store_orders:', orderError);
      return;
    }

    if (payload.items.length > 0) {
      const itemRows = payload.items.map((item) => ({
        client_id: payload.client_id,
        order_id: orderId,
        variant_id:
          item.variant_id && UUID_REGEX.test(item.variant_id)
            ? item.variant_id
            : null,
        product_name: item.product_name,
        size: item.size,
        qty: item.qty,
        unit_price: item.unit_price,
      }));

      const { error: itemsError } = await supabase
        .from('store_order_items')
        .insert(itemRows);

      if (itemsError) {
        console.error('Failed to insert into store_order_items:', itemsError);
      }
    }
  } catch (err) {
    console.error('Unexpected error creating store order:', err);
  }
}

export async function subscribeNewsletter(
  clientId: string | null,
  email: string
): Promise<{ ok: boolean; errorMessage?: string }> {
  if (!supabase || !clientId) {
    return {
      ok: false,
      errorMessage: 'Store newsletter is temporarily unavailable.',
    };
  }

  try {
    const { error } = await supabase.from('store_newsletter').insert({
      client_id: clientId,
      email: email.trim().toLowerCase(),
    });

    if (error) {
      if (
        error.code === '23505' ||
        error.message?.toLowerCase().includes('duplicate')
      ) {
        return { ok: true };
      }
      console.error('Failed to subscribe to store_newsletter:', error);
      return {
        ok: false,
        errorMessage: 'Unable to subscribe right now. Please try again.',
      };
    }

    return { ok: true };
  } catch (err) {
    console.error('Unexpected newsletter error:', err);
    return {
      ok: false,
      errorMessage: 'Unable to subscribe right now. Please try again.',
    };
  }
}
