import axios from 'axios';
import FormData from 'form-data';

const RODIN_API_URL = 'https://hyperhuman.deemos.com/api/v2';
// Vercel injects environment variables
const RODIN_API_KEY = process.env.RODIN_API_KEY;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  console.log('Received /api/rodin/generate request');
  const { base64ImageData, /* other optional params */ } = req.body;

  if (!base64ImageData) {
    return res.status(400).json({ error: 'Missing base64ImageData in request body' });
  }
  if (!RODIN_API_KEY) {
    console.error('RODIN_API_KEY environment variable not set on Vercel.');
    return res.status(500).json({ error: 'Server configuration error: API Key missing.' });
  }

  try {
    // Convert base64 to Buffer
    const imageBuffer = Buffer.from(base64ImageData.replace(/^data:image\/\w+;base64,/, ''), 'base64');

    // Create FormData
    const formData = new FormData();
    formData.append('images', imageBuffer, { filename: 'character.png', contentType: 'image/png' });
    
    // Add other optional parameters if passed from frontend
    // if (req.body.prompt) formData.append('prompt', req.body.prompt);
    // if (req.body.quality) formData.append('quality', req.body.quality);
    // etc.

    console.log('Sending generation request to Rodin API...');

    const response = await axios.post(`${RODIN_API_URL}/rodin`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${RODIN_API_KEY}`,
      },
      maxContentLength: Infinity, 
      maxBodyLength: Infinity
    });

    console.log('Rodin API Response Status:', response.status);
    console.log('Rodin API Response Data:', response.data);
    res.status(response.status).json(response.data); // Forward Rodin's response

  } catch (error) {
    const errorData = error.response?.data;
    const errorMessage = errorData?.message || errorData?.error || error.message || 'Unknown Rodin API error';
    console.error('Error calling Rodin generate API:', errorData || errorMessage);
    res.status(error.response?.status || 500).json({ 
        error: 'Failed to start Rodin generation.', 
        details: errorMessage
    });
  }
} 