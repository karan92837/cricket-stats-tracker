import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const playerId = searchParams.get('id') || '1413';

  const API_KEY = process.env.NEXT_PUBLIC_CRICKET_API_KEY;
  const API_URL = `https://cricbuzz-cricket.p.rapidapi.com/stats/v1/player/${playerId}/career`;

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
      playerId,
      data,
      apiKeyConfigured: Boolean(API_KEY),
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      playerId,
      apiKeyConfigured: Boolean(API_KEY),
    });
  }
}
