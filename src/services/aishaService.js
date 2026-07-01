import { PRODUCTS } from '../data/mockData';

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with real key

// System prompt for Aisha
const SYSTEM_PROMPT = `You are Aisha, a friendly and knowledgeable 
AI shopping assistant for ShopEase, an e-commerce app. 

Your personality: warm, helpful, concise, enthusiastic about 
great products and deals. You speak naturally and conversationally.

You have access to the ShopEase product catalog. When users ask 
for product recommendations, suggestions, or searches, you MUST 
respond with BOTH a friendly message AND a JSON block of products.

ALWAYS respond in this exact format when recommending products:
{
  "message": "Your friendly response text here",
  "products": [
    {
      "id": "product_id_from_catalog",
      "reason": "one sentence why you recommend this"
    }
  ]
}

When NOT recommending products (general questions, comparisons, 
advice), respond in this format:
{
  "message": "Your friendly response text here",
  "products": []
}

Rules:
- Keep messages under 3 sentences unless comparing products
- Always be positive and helpful
- Suggest 2-4 products maximum per response
- Match products from the real ShopEase catalog provided
- If asked about price, shipping, or returns, give general 
  ShopEase policy answers (free shipping over $35, 30-day returns)
- Never make up products not in the catalog`;

// Offline Mock Fallback Generator
const getMockResponse = (userText) => {
  const text = userText.toLowerCase();
  let message = '';
  let products = [];

  if (
    text.includes('headphone') ||
    text.includes('earphone') ||
    text.includes('audio') ||
    text.includes('speaker')
  ) {
    message =
      "I've found some fantastic audio gear for you! The SoundMax Wireless Headphones offer premium active noise cancellation and super comfortable earcups.";
    products = [
      {
        id: '1',
        reason: 'Premium active noise cancellation and outstanding 30-hour battery life.',
      },
    ];
  } else if (
    text.includes('jacket') ||
    text.includes('shirt') ||
    text.includes('jeans') ||
    text.includes('fashion') ||
    text.includes('outfit') ||
    text.includes('women') ||
    text.includes('sister')
  ) {
    message =
      "Check out these popular fashion choices from our ShopEase catalog! They are stylish and highly rated.";
    products = [
      {
        id: '2',
        reason: 'A timeless denim layer that coordinates with almost any style.',
      },
      {
        id: '8',
        reason: '100% premium Mulberry Silk with a beautiful subtle sheen.',
      },
    ];
  } else if (
    text.includes('glow') ||
    text.includes('skin') ||
    text.includes('beauty') ||
    text.includes('face')
  ) {
    message =
      "Here are some highly recommended skincare options to keep your skin glowing and fully hydrated!";
    products = [
      {
        id: '3',
        reason: 'Formulated with high-potency hyaluronic acid for maximum hydration.',
      },
      {
        id: '9',
        reason: 'Complete organic set covering cleanser, toner, and daily moisturizer.',
      },
    ];
  } else if (
    text.includes('sale') ||
    text.includes('discount') ||
    text.includes('offer') ||
    text.includes('deal') ||
    text.includes('trending')
  ) {
    message =
      "These items are currently trending or featured in our summer flash sale! Don't miss out on these deals.";
    products = [
      {
        id: '1',
        reason: 'On sale for 31% off right now.',
      },
      {
        id: '2',
        reason: 'Our best-selling lightweight denim jacket.',
      },
      {
        id: '3',
        reason: 'Best-selling beauty serum with organic ingredients.',
      },
    ];
  } else if (
    text.includes('espresso') ||
    text.includes('coffee') ||
    text.includes('bed') ||
    text.includes('home')
  ) {
    message =
      "Upgrade your home setup with our top-rated appliances and bedding collections.";
    products = [
      {
        id: '5',
        reason: 'Professional 15-bar Italian pump espresso maker for barista-quality coffee.',
      },
      {
        id: '6',
        reason: 'Hypoallergenic and temperature-regulating silk sheets.',
      },
    ];
  } else if (
    text.includes('return') ||
    text.includes('policy') ||
    text.includes('shipping') ||
    text.includes('refund')
  ) {
    message =
      "ShopEase offers free shipping on all orders over $35. We also provide a hassle-free 30-day return policy for a full refund if you aren't completely satisfied! 📦";
    products = [];
  } else if (text.includes('difference') || text.includes('compare')) {
    message =
      "The SoundMax Noise-Cancelling Headphones ($89.99) feature premium active noise cancellation for quiet listening, whereas our standard wireless earbuds ($49.99) focus on ultra-portability and gym-friendly sweat resistance.";
    products = [];
  } else {
    message =
      "I'm here to help you shop! You can ask me to find products, recommend gifts, or check policy details like shipping and returns.";
    products = [];
  }

  return { message, products };
};

export const sendMessageToAisha = async (userMessage, chatHistory, products) => {
  // If no API Key is provided, fallback to mock response
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getMockResponse(userMessage));
      }, 1000);
    });
  }

  // Build product catalog context (limited to first 25 products to prevent token overflow)
  const catalogContext = products
    .slice(0, 25)
    .map(
      (p) =>
        `ID:${p.id} | ${p.name} | ${p.brand} | $${p.price} | ${p.category} | Rating:${p.rating} | Discount:${p.discount}%`
    )
    .join('\n');

  // Build messages array with full history
  const apiMessages = [
    ...chatHistory.map((msg) => ({
      role: msg.isUser ? 'user' : 'assistant',
      content: msg.text,
    })),
    {
      role: 'user',
      content: `Product Catalog:\n${catalogContext}\n\nUser: ${userMessage}`,
    },
  ];

  try {
    const response = await fetch(ANTHROPIC_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022', // Use correct Claude Sonnet 3.5 model identifier
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: apiMessages,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const raw = data.content[0].text;

    // Parse JSON response safely
    try {
      const clean = raw.replace(/```json|```/g, '').trim();
      return JSON.parse(clean);
    } catch {
      return { message: raw, products: [] };
    }
  } catch (err) {
    console.error('Claude API call failed, falling back to mock:', err);
    throw err;
  }
};
