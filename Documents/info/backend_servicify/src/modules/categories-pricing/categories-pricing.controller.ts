import type { NextFunction, Request, Response } from 'express';
import { categoriesPricingService } from './categories-pricing.service.js';
import { priceEstimateQuerySchema, listCategoriesQuerySchema } from './categories-pricing.validator.js';

export const categoriesPricingController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { city } = listCategoriesQuerySchema.parse(req.query);
      const categories = await categoriesPricingService.listCategories(city);
      res.status(200).json({ success: true, categories });
    } catch (err) {
      next(err);
    }
  },

  async priceEstimate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = priceEstimateQuerySchema.parse(req.query);
      const estimate = await categoriesPricingService.priceEstimate(req.params.id, query);
      res.status(200).json(estimate);
    } catch (err) {
      next(err);
    }
  },
};
