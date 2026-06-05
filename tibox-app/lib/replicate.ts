const REPLICATE_API_TOKEN = process.env.EXPO_PUBLIC_REPLICATE_TOKEN ?? '';
const REPLICATE_BASE = 'https://api.replicate.com/v1';

// Model: stability-ai/stable-video-diffusion
// Takes an image and animates it into a short video clip
const VIDEO_MODEL = 'stability-ai/stable-video-diffusion:3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438';

export interface GenerateClipInput {
  imageUrl: string;      // First photo URL from Supabase Storage
  mood: string;          // emotivo, alegre, engraçado, romântico
  message: string;       // Recipient message
  recipientName: string;
}

export interface ReplicatePrediction {
  id: string;
  status: 'starting' | 'processing' | 'succeeded' | 'failed' | 'canceled';
  output?: string[];
  error?: string;
  urls: {
    get: string;
    cancel: string;
  };
}

export async function startVideoGeneration(input: GenerateClipInput): Promise<ReplicatePrediction> {
  const response = await fetch(`${REPLICATE_BASE}/predictions`, {
    method: 'POST',
    headers: {
      Authorization: `Token ${REPLICATE_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      version: VIDEO_MODEL,
      input: {
        input_image: input.imageUrl,
        sizing_strategy: 'maintain_aspect_ratio',
        frames_per_second: 6,
        motion_bucket_id: 127,
        cond_aug: 0.02,
        decoding_t: 7,
        video_length: '25_frames_with_svd_xt',
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Replicate API error: ${response.status}`);
  }

  return response.json();
}

export async function pollPrediction(predictionId: string): Promise<ReplicatePrediction> {
  const response = await fetch(`${REPLICATE_BASE}/predictions/${predictionId}`, {
    headers: { Authorization: `Token ${REPLICATE_API_TOKEN}` },
  });

  if (!response.ok) {
    throw new Error(`Replicate poll error: ${response.status}`);
  }

  return response.json();
}

export async function waitForCompletion(
  predictionId: string,
  onProgress?: (step: number) => void,
  maxWaitMs = 180_000
): Promise<string | null> {
  const start = Date.now();
  let step = 0;

  while (Date.now() - start < maxWaitMs) {
    const pred = await pollPrediction(predictionId);

    if (pred.status === 'succeeded' && pred.output?.[0]) {
      return pred.output[0];
    }

    if (pred.status === 'failed' || pred.status === 'canceled') {
      return null;
    }

    onProgress?.(step++);
    await new Promise(r => setTimeout(r, 3000));
  }

  return null;
}
