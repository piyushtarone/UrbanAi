import { Response } from 'express';
import Issue from './issue.model';
import User from '../users/user.model';

export class IssueController {
  static async createIssue(req: any, res: Response) {
    try {
      const { title, category, description, lat, lng, address } = req.body;
      const userId = req.user._id;

      const imageUrls = req.files ? (req.files as any[]).map(file => file.path) : [];

      const issue = await Issue.create({
        title,
        category,
        description,
        location: {
          lat: parseFloat(lat) || 0,
          lng: parseFloat(lng) || 0,
          address
        },
        reporter: userId,
        images: imageUrls,
        status: 'pending'
      });

      await User.findByIdAndUpdate(userId, {
        $inc: { reportsCount: 1, impactScore: 10 }
      });

      res.status(201).json(issue);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getMyIssues(req: any, res: Response) {
    try {
      const issues = await Issue.find({ reporter: req.user._id }).sort({ createdAt: -1 });
      res.status(200).json(issues);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getAllIssues(req: any, res: Response) {
    try {
      const issues = await Issue.find()
        .populate('reporter', 'name email')
        .sort({ createdAt: -1 });
      res.status(200).json(issues);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateStatus(req: any, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden: Admin access required' });
      }

      const issue = await Issue.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).populate('reporter', 'name email');

      if (!issue) {
        return res.status(404).json({ message: 'Issue not found' });
      }

      res.status(200).json(issue);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
