import express from 'express';
import Replicate from 'replicate';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

app.get('/', (req, res) => res.send('AI Video Generator Server is running'));

app.post('/generate', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const prediction = await replicate.predictions.create({
      model: "minimax/video-01",
      input: { prompt }
    });

    console.log("Prediction started:", prediction.id);

    res.json({
      status: 'success',
      message: 'Video generation started',
      predictionId: prediction.id
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to generate video' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
