import type { StoreProduct, StoreVariant } from './supabase';

const BASE =
  'https://nttbyorabgncamgvllhm.supabase.co/storage/v1/object/public/product-images';

function buildImages(folder: string, prefix: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, index) => `${BASE}/${folder}/${prefix}-${index + 1}.jpg`
  );
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatPrice(price: number): string {
  return Number.isInteger(price) ? `$${price}` : `$${price.toFixed(2)}`;
}

const STANDARD_SIZES = ['S', 'M', 'L', 'XL'] as const;

const TRACKSUIT_DESCRIPTION =
  'Mashwabane summer tracksuit. Lightweight zip-up top with a front pocket and matching pants.';
const CAMO_DESCRIPTION =
  'Limited edition. High quality fabric with a fleece inside. Few pieces made.';
const TEE_DESCRIPTION =
  'Fake Friends graphic tee. Available in black, brown, pink and more colours.';

interface ProductSpec {
  id: string;
  name: string;
  price: number;
  folder: string;
  prefix: string;
  count: number;
  category: string;
  featured: boolean;
  description: string;
  limited?: boolean;
}

const PRODUCT_SPECS: ProductSpec[] = [
  {
    id: 'ff-navy-blue-tracksuit',
    name: 'Navy Blue Tracksuit',
    price: 70,
    folder: 'fake-friends-products/navy-blue',
    prefix: 'navy-blue',
    count: 4,
    category: 'Tracksuits',
    featured: true,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-sky-blue-tracksuit',
    name: 'Sky Blue Tracksuit',
    price: 70,
    folder: 'fake-friends-products/sky-blue',
    prefix: 'sky-blue',
    count: 4,
    category: 'Tracksuits',
    featured: true,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-green-tracksuit',
    name: 'Green Tracksuit',
    price: 70,
    folder: 'fake-friends-products/green',
    prefix: 'green',
    count: 4,
    category: 'Tracksuits',
    featured: false,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-red-tracksuit',
    name: 'Red Tracksuit',
    price: 70,
    folder: 'fake-friends-products/red',
    prefix: 'red',
    count: 4,
    category: 'Tracksuits',
    featured: true,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-brown-tracksuit',
    name: 'Brown Tracksuit',
    price: 70,
    folder: 'fake-friends-products/brown',
    prefix: 'brown',
    count: 4,
    category: 'Tracksuits',
    featured: false,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-purple-tracksuit',
    name: 'Purple Tracksuit',
    price: 70,
    folder: 'fake-friends-products-batch2/purple',
    prefix: 'purple',
    count: 4,
    category: 'Tracksuits',
    featured: false,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-white-tracksuit',
    name: 'White Tracksuit',
    price: 70,
    folder: 'fake-friends-products-batch2/white',
    prefix: 'white',
    count: 4,
    category: 'Tracksuits',
    featured: false,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-black-tracksuit',
    name: 'Black Tracksuit',
    price: 70,
    folder: 'fake-friends-products-batch2/black',
    prefix: 'black',
    count: 5,
    category: 'Tracksuits',
    featured: false,
    description: TRACKSUIT_DESCRIPTION,
  },
  {
    id: 'ff-limited-edition-camo-tracksuit',
    name: 'Limited Edition Camo Tracksuit',
    price: 100,
    folder: 'fake-friends-products-batch2/limited-edition-camo',
    prefix: 'limited-edition-camo',
    count: 4,
    category: 'Tracksuits',
    featured: true,
    description: CAMO_DESCRIPTION,
    limited: true,
  },
  {
    id: 'ff-fake-friends-tee',
    name: 'Fake Friends Tee',
    price: 15,
    folder: 'fake-friends-products-batch2/tees-black-pink-brown',
    prefix: 'tees-black-pink-brown',
    count: 1,
    category: 'Tees',
    featured: false,
    description: TEE_DESCRIPTION,
  },
];

function createFallbackProduct(spec: ProductSpec, index: number): StoreProduct {
  const slug = toSlug(spec.name);
  const sizes = [...STANDARD_SIZES];
  const variants: StoreVariant[] = sizes.map((size) => ({
    id: `${spec.id}-${size.toLowerCase()}`,
    client_id: '',
    product_id: spec.id,
    size,
    color: null,
    sku: null,
    stock: 10,
  }));

  return {
    id: spec.id,
    client_id: '',
    name: spec.name,
    slug,
    description: spec.description,
    category: spec.category,
    price: spec.price,
    images: buildImages(spec.folder, spec.prefix, spec.count),
    featured: spec.featured,
    limited: Boolean(spec.limited),
    active: true,
    created_at: new Date(Date.UTC(2026, 0, 10 - index)).toISOString(),
    sizes,
    variants,
  };
}

export const PRODUCTS: StoreProduct[] = PRODUCT_SPECS.map(createFallbackProduct);
