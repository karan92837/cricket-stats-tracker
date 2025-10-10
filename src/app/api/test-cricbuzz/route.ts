import { NextResponse } from 'next/server';

export async function GET() {
  const API_KEY = process.env.NEXT_PUBLIC_CRICKET_API_KEY;
  const API_URL = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live';

  try {
    const response = await fetch(API_URL, {
      headers: {
        'X-RapidAPI-Key': API_KEY || '',
        'X-RapidAPI-Host': 'cricbuzz-cricket.p.rapidapi.com',
      },
    });

    const data = await response.json();

    return NextResponse.json({
      success: response.ok,
      status: response.status,
      data,
      apiKeyConfigured: Boolean(API_KEY),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      apiKeyConfigured: Boolean(API_KEY),
    });
  }
}
