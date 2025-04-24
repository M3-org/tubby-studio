import axios from 'axios';

const RODIN_API_URL = 'https://hyperhuman.deemos.com/api/v2';
const RODIN_API_KEY = process.env.RODIN_API_KEY;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { task_uuid } = req.body;
  console.log(`Received /api/rodin/download request for uuid: ${task_uuid}`);

  if (!task_uuid) {
    return res.status(400).json({ error: 'Missing task_uuid in request body' });
  }
  if (!RODIN_API_KEY) {
    console.error('RODIN_API_KEY environment variable not set on Vercel.');
    return res.status(500).json({ error: 'Server configuration error: API Key missing.' });
  }

  try {
    const response = await axios.post(`${RODIN_API_URL}/download`,
      { task_uuid }, // Send uuid in JSON body
      {
        headers: {
          'Authorization': `Bearer ${RODIN_API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );

    console.log('Rodin Download Response:', response.data);
    res.status(response.status).json(response.data);

  } catch (error) {
    const errorData = error.response?.data;
    const errorMessage = errorData?.message || errorData?.error || error.message || 'Unknown Rodin API error';
    console.error('Error calling Rodin download API:', errorData || errorMessage);
    res.status(error.response?.status || 500).json({ 
        error: 'Failed to get Rodin download links.', 
        details: errorMessage
    });
  }
} 