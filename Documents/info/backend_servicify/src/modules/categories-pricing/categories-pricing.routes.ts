import { Router } from 'express';
import { categoriesPricingController } from './categories-pricing.controller.js';
import { optionalAuthMiddleware } from '../../middlewares/auth.middleware.js';

export const categoriesPricingRouter = Router();

categoriesPricingRouter.get('/', optionalAuthMiddleware, categoriesPricingController.list);
categoriesPricingRouter.get('/:id/price-estimate', optionalAuthMiddleware, categoriesPricingController.priceEstimate);
