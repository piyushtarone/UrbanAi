import { OAuth2Client, TokenPayload } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../users/user.model';

// We will initialize this lazily to ensure environment variables are loaded
let client: OAuth2Client;

export class AuthService {
  private static getClient() {
    if (!client) {
      if (!process.env.GOOGLE_CLIENT_ID) {
        console.error('CRITICAL: GOOGLE_CLIENT_ID is not defined in environment variables!');
      }
      client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    }
    return client;
  }

  static async verifyGoogleToken(token: string): Promise<TokenPayload | undefined> {
    try {
      const googleClient = this.getClient();
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      return ticket.getPayload();
    } catch (error) {
      throw new Error('Invalid Google token');
    }
  }

  static generateToken(user: IUser): string {
    return jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your_jwt_secret',
      { expiresIn: '7d' }
    );
  }

  static async authenticateUser(googleToken: string) {
    const payload = await this.verifyGoogleToken(googleToken);
    
    if (!payload || !payload.sub) {
      throw new Error('Authentication failed');
    }

    let user = await User.findOne({ googleId: payload.sub });

    if (!user) {
      user = await User.create({
        googleId: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        role: 'citizen'
      });
    }

    const token = this.generateToken(user);
    return { user, token };
  }

  static async authenticateAdmin(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) throw new Error('Invalid credentials');
    
    if (user.role !== 'admin') throw new Error('Access denied: Admin only');
    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new Error('Invalid credentials');

    const token = this.generateToken(user);
    return { user, token };
  }
}
