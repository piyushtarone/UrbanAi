import { Request, Response } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
  static async googleLogin(req: Request, res: Response) {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({ message: 'Token is required' });
      }

      const { user, token: jwtToken } = await AuthService.authenticateUser(token);
      
      res.status(200).json({ user, token: jwtToken });
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  static async adminLogin(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      const { user, token } = await AuthService.authenticateAdmin(email, password);
      
      res.status(200).json({ user, token });
    } catch (error: any) {
      res.status(401).json({ message: error.message });
    }
  }

  static async getProfile(req: any, res: Response) {
    try {
      res.status(200).json(req.user);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
