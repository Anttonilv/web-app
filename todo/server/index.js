import express from 'express';
import cors from 'cors';
import todoRouter from './routes/todoRouter.js';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/', todoRouter);

app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: {
      message: err.message,
      status: statusCode,
    },
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
