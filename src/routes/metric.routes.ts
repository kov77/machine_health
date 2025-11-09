import { Router } from 'express';
import * as metricController from '../controllers/metric.controller';

const router = Router();

router.get('/', metricController.getAllMetrics);
router.get('/:id', metricController.getMetricById);
router.post('/', metricController.createMetric);
router.delete('/:id', metricController.deleteMetric);

export default router;
