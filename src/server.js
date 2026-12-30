import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import notesRoutes from './routes/notesRouters.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

import { connectMongoDB } from './db/connectMongoDB.js';

const app = express();
const port = process.env.PORT;


app.use(logger);

app.use(express.json());

app.use(cors({ origin: "*" }));

app.use(notesRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

await connectMongoDB();

app.listen(port, () => {
  console.log(`Web server is running on localhost:${port}`);
});
