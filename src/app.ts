import express from 'express';
import { errorHandler } from './middlewares/error.middleware';
import routes from './routes';

const app = express();

// app.use(cors());
app.use(express.json());

app.use('/api', routes);

// global error handler
app.use(errorHandler);

export default app;
