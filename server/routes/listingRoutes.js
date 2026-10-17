// import express from 'express';
// import { getListings, getListingById, createListing, deleteListing, toggleApproveListing } from '../controllers/listingController.js';
// import { authMiddleware } from '../middleware/auth.js';

// const router = express.Router();

// router.get('/', getListings);
// router.get('/:id', getListingById);
// router.post('/', authMiddleware, createListing);
// router.delete('/:id', authMiddleware, deleteListing);
// router.patch('/:id/approve', authMiddleware, toggleApproveListing);

// export default router;


import express from 'express';
import {
  getListings, getListingById, createListing, deleteListing, toggleApproveListing,
} from '../controllers/listingController.js';
import { authMiddleware, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getListings);
router.get('/:id', getListingById);
router.post('/', authMiddleware, requireRole('owner', 'admin'), createListing);
router.delete('/:id', authMiddleware, requireRole('admin'), deleteListing);
router.patch('/:id/approve', authMiddleware, requireRole('admin'), toggleApproveListing);

export default router;