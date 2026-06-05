import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const REPLICATE_TOKEN = Deno.env.get('REPLICATE_TOKEN') ?? '';
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

const VIDEO_MODEL = 'stability-ai/stable-video-diffusion:3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { giftId, imageUrl, mood, recipientName, message } = await req.json();

    if (!giftId || !imageUrl) {
      return errorResponse('giftId and imageUrl required', 400);
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

    // Start Replicate prediction
    const predResp = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        Authorization: `Token ${REPLICATE_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: VIDEO_MODEL,
        input: {
          input_image: imageUrl,
          sizing_strategy: 'maintain_aspect_ratio',
          frames_per_second: 6,
          motion_bucket_id: mapMoodToMotion(mood),
          cond_aug: 0.02,
          decoding_t: 7,
          video_length: '25_frames_with_svd_xt',
        },
      }),
    });

    if (!predResp.ok) {
      throw new Error(`Replicate error: ${predResp.status}`);
    }

    const prediction = await predResp.json();
    const predId = prediction.id;

    // Poll until done (max 3 min)
    let clipUrl: string | null = null;
    for (let i = 0; i < 60; i++) {
      await sleep(3000);
      const poll = await fetch(`https://api.replicate.com/v1/predictions/${predId}`, {
        headers: { Authorization: `Token ${REPLICATE_TOKEN}` },
      });
      const result = await poll.json();

      if (result.status === 'succeeded' && result.output?.[0]) {
        clipUrl = result.output[0];
        break;
      }
      if (result.status === 'failed' || result.status === 'canceled') {
        break;
      }
    }

    // Update gift record
    await supabase
      .from('gifts')
      .update({
        status: clipUrl ? 'ready' : 'draft',
        clip_url: clipUrl ?? null,
      })
      .eq('id', giftId);

    return new Response(JSON.stringify({ clipUrl }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return errorResponse(String(err), 500);
  }
});

function mapMoodToMotion(mood: string): number {
  const map: Record<string, number> = {
    emotive: 100,
    happy: 127,
    funny: 150,
    romantic: 80,
  };
  return map[mood] ?? 100;
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function errorResponse(msg: string, status: number) {
  return new Response(JSON.stringify({ error: msg }), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
