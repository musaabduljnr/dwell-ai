import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Configuration - Use environment variables for security
// You can set this in a .env file or your terminal: $env:GOOGLE_AI_KEY="your_key_here"
const API_KEY = process.env.GOOGLE_AI_KEY || 'YOUR_GOOGLE_AI_STUDIO_API_KEY'; 
const MODEL = 'gemini-flash-latest';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

/**
 * Parses a natural language message into structured real estate filters.
 * @param {string} message - The user's input message
 * @returns {Promise<Object|null>} - Structured filters or null if parsing fails
 */
export const parseMessage = async (message) => {
  try {
    const prompt = `
      Extract real estate search filters from the following message. 
      Return ONLY valid JSON with exactly these fields:
      - location (string or null)
      - max_price (number or null)
      - bedrooms (number or null)
      - property_type (string or null)

      Rules:
      - No markdown formatting (no \`\`\`json)
      - No conversational text or explanations
      - If a value is missing, set it to null
      - max_price should be a number (e.g., 500000)

      Message: "${message}"
    `;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          response_mime_type: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extract the text response from Gemini's structure
    let content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!content) return null;

    // Strip markdown code blocks if present
    content = content.replace(/```json/g, '').replace(/```/g, '').trim();

    // Safely parse the JSON output
    try {
      return JSON.parse(content);
    } catch (e) {
      console.error('Failed to parse AI response as JSON:', content);
      return null;
    }

  } catch (error) {
    console.error('Error calling AI service:', error);
    return null;
  }
};

// --- Sample Usage ---
/*
const testMessage = "3-bedroom in Lugbe under 500k";
parseMessage(testMessage).then(filters => {
  console.log('Extracted Filters:', filters);
});
*/
