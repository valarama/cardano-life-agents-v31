import type { NextApiRequest, NextApiResponse } from 'next';

// Text-to-Speech API for Indian Voice Generation
// Uses Google Cloud Text-to-Speech API

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    text,
    languageCode = 'en-IN',
    voiceName = 'en-IN-Wavenet-D',
    speakingRate = 1.0,
    pitch = 0.0,
  } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  // GCP Text-to-Speech API endpoint
  const TTS_API_URL = process.env.TTS_API_URL || 'https://texttospeech.googleapis.com/v1/text:synthesize';
  const GCP_API_KEY = process.env.GCP_API_KEY;

  // If no API key, return script as text for external TTS
  if (!GCP_API_KEY) {
    // Return a mock response with instructions
    return res.status(200).json({
      message: 'TTS API not configured. Use these settings with Google Cloud TTS or external service:',
      text: text,
      settings: {
        languageCode,
        voiceName,
        speakingRate,
        pitch,
      },
      externalServices: [
        {
          name: 'Google Cloud TTS',
          url: 'https://cloud.google.com/text-to-speech',
          voices: [
            'en-IN-Wavenet-A (Female)',
            'en-IN-Wavenet-B (Male)',
            'en-IN-Wavenet-C (Male)',
            'en-IN-Wavenet-D (Female)',
            'en-IN-Neural2-A (Female)',
            'en-IN-Neural2-B (Male)',
          ]
        },
        {
          name: 'ElevenLabs',
          url: 'https://elevenlabs.io',
          note: 'High quality Indian English voices'
        },
        {
          name: 'Murf AI',
          url: 'https://murf.ai',
          note: 'Professional Indian voiceovers'
        }
      ]
    });
  }

  try {
    const requestBody = {
      input: {
        text: text,
      },
      voice: {
        languageCode: languageCode,
        name: voiceName,
        ssmlGender: voiceName.includes('-A') || voiceName.includes('-D') ? 'FEMALE' : 'MALE',
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: speakingRate,
        pitch: pitch,
        effectsProfileId: ['headphone-class-device'],
      },
    };

    const response = await fetch(`${TTS_API_URL}?key=${GCP_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('TTS API Error:', error);
      return res.status(500).json({ 
        error: 'TTS generation failed',
        details: error 
      });
    }

    const data = await response.json();
    
    // Convert base64 audio to buffer
    const audioBuffer = Buffer.from(data.audioContent, 'base64');
    
    // Set headers for audio download
    res.setHeader('Content-Type', 'audio/mp3');
    res.setHeader('Content-Disposition', 'attachment; filename="voice-script.mp3"');
    res.setHeader('Content-Length', audioBuffer.length);
    
    return res.send(audioBuffer);

  } catch (error) {
    console.error('TTS Error:', error);
    return res.status(500).json({ 
      error: 'Text-to-speech generation failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

// API Configuration
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};
