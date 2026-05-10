import { Router } from 'express';
import { IssueController } from './issue.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { upload } from '../../config/cloudinary';

const router = Router();

router.post('/', authMiddleware, upload.array('images', 5), IssueController.createIssue);
router.get('/my-reports', authMiddleware, IssueController.getMyIssues);
router.get('/', IssueController.getAllIssues);
router.patch('/:id/status', authMiddleware, IssueController.updateStatus);

export default router;
