import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

function sanitize(str: string): string {
  return str.trim().replace(/<[^>]*>/g, '').substring(0, 2000);
}

export async function GET() {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });
  }

  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 503 });
  }

  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const { name, email, title, description, skills, location, website } = body;

  // Server-side validation
  if (!name || !email || !title || !description || !skills) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
  }
  if (description.trim().length < 30) {
    return NextResponse.json({ error: 'Description must be at least 30 characters.' }, { status: 400 });
  }
  if (name.trim().length > 100) {
    return NextResponse.json({ error: 'Name is too long.' }, { status: 400 });
  }
  if (website && !/^https?:\/\/.+/.test(website)) {
    return NextResponse.json({ error: 'Invalid website URL.' }, { status: 400 });
  }

  const payload = {
    name: sanitize(name),
    email: sanitize(email).substring(0, 254),
    title: sanitize(title).substring(0, 150),
    description: sanitize(description),
    skills: sanitize(skills).substring(0, 500),
    location: sanitize(location || '').substring(0, 100),
    website: sanitize(website || '').substring(0, 300),
  };

  const { data, error } = await supabase.from('listings').insert([payload]).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
