import express from 'express';
import {
  getListings, getMyListings, getListingById,
  createListing, updateListing, deleteListing, toggleApproveListing,
} from '../controllers/listingController.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getListings);
router.get('/mine', authMiddleware, requireRole('owner', 'admin'), getMyListings); // must stay above '/:id'
router.get('/:id', getListingById);
router.post('/', authMiddleware, requireRole('owner', 'admin'), createListing);
router.put('/:id', authMiddleware, requireRole('owner', 'admin'), updateListing);
router.delete('/:id', authMiddleware, requireRole('owner', 'admin'), deleteListing);
router.patch('/:id/approve', authMiddleware, requireRole('admin'), toggleApproveListing);

export default router;