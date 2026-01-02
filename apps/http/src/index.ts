import express from 'express';
import { prisma } from '@repo/db/client';
import { auth } from './middleware';

const app = express();

app.use(express.json());

app.post('/website',auth, async (req, res) => {
  if(!req.body.url) {
    return res.status(400).send('URL is required');
  }
  const website = await prisma.website.create({
    data: {
      url: req.body.url,
      time_added: new Date(),
    },
  });
  res.json(
    {
      success: true,
      id: website.id,
    }
  );
});



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});