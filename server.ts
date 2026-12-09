import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { COLLECTION_CATEGORIES, SHOWCASE_PRODUCTS } from './src/data/catalogue.ts';
import type { EnquiryPayload } from './src/types/jewellery.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  submittedAt: string;
}

async function readEnquiries(): Promise<StoredEnquiry[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveEnquiry(entry: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readEnquiries();
  existing.unshift(entry);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function validatePhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^\d+$/.test(digits);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, brand: 'Jewel Ishq' });
  });

  // Catalogue API with real filtering & sorting
  app.get('/api/catalogue', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const occasion = typeof req.query.occasion === 'string' ? req.query.occasion.trim() : '';
    const style = typeof req.query.style === 'string' ? req.query.style.trim() : '';
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const sort = typeof req.query.sort === 'string' ? req.query.sort.trim() : 'featured';
    const newArrivalsOnly = req.query.newArrivals === 'true';

    let items = [...SHOWCASE_PRODUCTS];

    if (category && category !== 'all') {
      items = items.filter((item) => item.categorySlug === category);
    }
    if (occasion && occasion !== 'all') {
      items = items.filter((item) => item.occasion === occasion);
    }
    if (style && style !== 'all') {
      items = items.filter((item) => item.designStyle === style);
    }
    if (newArrivalsOnly) {
      items = items.filter((item) => item.newArrival);
    }
    if (q) {
      items = items.filter((item) => {
        const haystack = [
          item.name,
          item.categoryName,
          item.jewelleryType,
          item.occasion,
          item.designStyle,
          item.description,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    if (sort === 'newest') {
      items.sort((a, b) => Number(b.newArrival) - Number(a.newArrival) || a.displayOrder - b.displayOrder);
    } else if (sort === 'title-asc') {
      items.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      items.sort((a, b) => Number(b.featured) - Number(a.featured) || a.displayOrder - b.displayOrder);
    }

    res.json({
      categories: COLLECTION_CATEGORIES,
      products: items,
      total: items.length,
    });
  });

  // Single product detail API
  app.get('/api/products/:slug', (req, res) => {
    const product = SHOWCASE_PRODUCTS.find((p) => p.slug === req.params.slug);
    if (!product) {
      res.status(404).json({ error: 'Design not found in catalogue.' });
      return;
    }

    const related = SHOWCASE_PRODUCTS.filter(
      (p) => p.slug !== product.slug && (p.categorySlug === product.categorySlug || p.occasion === product.occasion)
    ).slice(0, 4);

    res.json({ product, related });
  });

  // Real enquiry submission endpoint
  app.post('/api/enquiries', async (req, res) => {
    const body = req.body as Partial<EnquiryPayload> | undefined;
    if (!body) {
      res.status(400).json({ error: 'Invalid enquiry payload.' });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const mobileNumber = typeof body.mobileNumber === 'string' ? body.mobileNumber.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const enquiryType = typeof body.enquiryType === 'string' ? body.enquiryType.trim() : 'Product Information';
    const productName = typeof body.productName === 'string' ? body.productName.trim() : '';
    const productSlug = typeof body.productSlug === 'string' ? body.productSlug.trim() : '';
    const productUrl = typeof body.productUrl === 'string' ? body.productUrl.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }

    if (!validatePhone(mobileNumber)) {
      res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (message.length < 5) {
      res.status(400).json({ error: 'Please share a brief note about what you are looking for.' });
      return;
    }

    const referenceId = `JI-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const submittedAt = new Date().toISOString();

    const record: StoredEnquiry = {
      referenceId,
      submittedAt,
      fullName,
      mobileNumber,
      email: email || undefined,
      enquiryType: enquiryType as EnquiryPayload['enquiryType'],
      productName: productName || undefined,
      productSlug: productSlug || undefined,
      productUrl: productUrl || undefined,
      message,
    };

    try {
      await saveEnquiry(record);
      res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        message: 'Thank you. Your enquiry has been received by the Jewel Ishq Malad West store team.',
      });
    } catch (err) {
      console.error('Failed to persist enquiry:', err);
      res.status(500).json({ error: 'Unable to save your enquiry right now. Please call +91 96531 15512.' });
    }
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // Dynamic sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const staticPaths = [
      '/',
      '/about',
      '/collections',
      '/new-arrivals',
      '/bridal-edit',
      '/gallery',
      '/reviews',
      '/contact',
      '/visit-store',
      '/wishlist',
      '/search',
      '/privacy-policy',
      '/terms-and-conditions',
      ...COLLECTION_CATEGORIES.map((c) => `/collections/${c.slug}`),
      ...SHOWCASE_PRODUCTS.map((p) => `/product/${p.slug}`),
    ];

    const urls = staticPaths
      .map(
        (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`
      )
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Jewel Ishq server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
