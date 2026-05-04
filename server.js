import { parseMessage } from './services/ai.js';
import { filterListings } from './services/search.js';
import express from 'express';

const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// GET /health returns { status: "ok" }
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

app.post('/message', async (req, res) => {
  try {
    const { message } = req.body;

    console.log('Received message:', message);

    // 1. AI parses message
    const filters = await parseMessage(message);

    console.log('Filters:', filters);

    // 2. Search listings
    const results = await filterListings(filters);

    // 3. Return results
    const formatted = results.slice(0, 5).map((item, index) => {
      return `
${index + 1}. ${item.title} — ₦${item.price}
📍 ${item.location}
👤 ${item.agent_name} (${item.agent_phone})
`;
    }).join("\n");

    res.json({
      reply: `Here are available apartments:\n\n${formatted}`
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
