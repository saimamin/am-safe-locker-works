export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  modelNumber?: string;
  referenceNumber?: string;
  shortDescription: string;
  description: string;
  price: number | null;
  image: string;
  gallery: string[];
  features: string[];
  specifications: Record<string, string>;
  badge: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  productId: string;
  createdAt: string;
  read: boolean;
};

export type SiteSettings = {
  brandName: string;
  tagline: string;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  aboutTitle: string;
  aboutBody: string;
  phones: string[];
  email: string;
  address: string;
  facebook: string;
  whatsapp: string;
  credentials: string[];
};

export type Database = {
  products: Product[];
  categories: Category[];
  inquiries: Inquiry[];
  settings: SiteSettings;
};

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
