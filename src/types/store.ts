import type { StoreProduct, StoreVariant } from '../../lib/supabase';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export type AppPage =
  | { view: 'home' }
  | { view: 'shop'; category?: string }
  | { view: 'product'; slug: string }
  | { view: 'community' }
  | { view: 'about' }
  | { view: 'support'; section?: 'whatsapp' | 'returns' | 'contact' };

export interface CartItem {
  product: StoreProduct;
  variant: StoreVariant | null;
  quantity: number;
}
