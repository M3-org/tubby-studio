import axios from 'axios';

const RODIN_API_URL = 'https://hyperhuman.deemos.com/api/v2';
const RODIN_API_KEY = process.env.RODIN_API_KEY;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { subscription_key } = req.body;
  console.log(`Received /api/rodin/status request for key: ${subscription_key}`);

  if (!subscription_key) {
    return res.status(400).json({ error: 'Missing subscription_key in request body' });
  }
  if (!RODIN_API_KEY) {
    console.error('RODIN_API_KEY environment variable not set on Vercel.');
    return res.status(500).json({ error: 'Server configuration error: API Key missing.' });
  }

  try {
    const response = await axios.post(`${RODIN_API_URL}/status`,
      { subscription_key }, // Send key in JSON body
      {
        headers: {
          'Authorization': `Bearer ${RODIN_API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );
    
    console.log('Rodin Status Response:', response.data);
    const jobStatus = response.data?.jobs?.[0]?.status || 'Unknown';
    res.status(response.status).json({ status: jobStatus, raw: response.data });

  } catch (error) {
    const errorData = error.response?.data;
    const errorMessage = errorData?.message || errorData?.error || error.message || 'Unknown Rodin API error';
    console.error('Error calling Rodin status API:', errorData || errorMessage);
    res.status(error.response?.status || 500).json({ 
        error: 'Failed to get Rodin job status.', 
        details: errorMessage
    });
  }
} 