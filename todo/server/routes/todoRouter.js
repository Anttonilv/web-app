import { Router } from 'express';
import { pool } from '../helper/db.js';

const router = Router();

router.get('/tasks', (req, res, next) => {
  pool.query('SELECT * FROM task', (err, result) => {
    if (err) return next(err);
    res.status(200).json(result.rows || []);
  });
});

router.post('/tasks', (req, res, next) => {
  const { description } = req.body;
  if (!description) {
    const error = new Error('Description required');
    error.status = 400;
    return next(error);
  }

  pool.query(
    'INSERT INTO task (description) VALUES ($1) RETURNING *',
    [description],
    (err, result) => {
      if (err) return next(err);
      res.status(201).json(result.rows[0]);
    }
  );
});

router.delete('/tasks/:id', (req, res, next) => {
  const { id } = req.params;

  pool.query('DELETE FROM task WHERE id=$1', [id], (err, result) => {
    if (err) return next(err);
    if (result.rowCount === 0) {
      const error = new Error('Task not found');
      error.status = 404;
      return next(error);
    }
    res.status(200).json({ id: Number(id) });
  });
});

export default router;
