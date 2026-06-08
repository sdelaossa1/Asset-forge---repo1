const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Mock product data (should match frontend)
const products = {
  'freelancer-notion-dashboard': { name: 'Freelancer OS: Ultimate Notion Dashboard', price: 2900 },
  'business-plan-template': { name: 'Comprehensive Business Plan Template', price: 3900 },
  'instagram-kit': { name: 'Premium Instagram Story & Post Kit', price: 1900 },
  'modern-resume-template': { name: 'Modern & Minimalist Resume Template', price: 1500 },
  'social-media-content-calendar': { name: 'Social Media Content Calendar', price: 2500 },
  'startup-pitch-deck': { name: 'High-Impact Startup Pitch Deck', price: 4900 },
  'personal-portfolio-template': { name: 'Personal Portfolio Template', price: 2900 }
};

app.post('/create-checkout-session', async (req, res) => {
  const { productId } = req.body;
  const product = products[productId];

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  // If STRIPE_SECRET_KEY is present, use real Stripe
  if (process.env.STRIPE_SECRET_KEY) {
    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: product.name,
              },
              unit_amount: product.price,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}&product=${productId}`,
        cancel_url: `${process.env.FRONTEND_URL}/cancel`,
      });
      return res.json({ id: session.id, url: session.url });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  } else {
    // Mock checkout for development
    console.log(`Mock checkout for product: ${productId}`);
    return res.json({ 
      id: 'mock_session_id', 
      url: `${process.env.FRONTEND_URL}/success?mock=true&product=${productId}` 
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
