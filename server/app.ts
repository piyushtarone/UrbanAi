import express from 'express';
import path from 'path';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './modules/auth/auth.routes';
import issueRoutes from './modules/issues/issue.routes';

const app = express();

// Middleware
app.use(cors());
app.use(helmet({
  contentSecurityPolicy: false, // Keep false if you have external assets like Google Fonts or Cloudinary
  hsts: true,                  // Allow HSTS
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes);

// Serve static files from the Angular app
const clientPaths = [
  // 1. Production Bundle Path (Relative to bundled index.js in server/dist/)
  path.join(__dirname, '../../client/client/browser'), 
  // 2. Production Bundle Fallback (if 'dist' is present)
  path.join(__dirname, '../../client/dist/client/browser'),
  // 3. Current Working Directory Path (Relative to 'server' folder where PM2 runs)
  path.join(process.cwd(), '../client/client/browser'),
  // 4. Local Development Path
  path.join(__dirname, '../client/dist/client/browser'),
  // 5. Direct Fallback
  path.join(process.cwd(), 'client/client/browser')
];

let clientPath = '';
for (const p of clientPaths) {
  if (require('fs').existsSync(path.join(p, 'index.html'))) {
    clientPath = p;
    console.log(`[DEPLOYMENT] SUCCESS: Serving frontend from: ${p}`);
    break;
  }
}

if (!clientPath) {
  clientPath = clientPaths[0]; // Fallback to first even if not found
  console.warn(`[DEPLOYMENT] WARNING: Frontend files not found at expected locations. Defaulting to: ${clientPath}`);
}

app.use(express.static(clientPath));

// For any other routes, serve index.html (Angular routing)
app.use((req, res, next) => {
  // If the request is for an API or has a file extension (like .js, .css, .png), skip index.html
  if (req.path.startsWith('/api') || req.path.includes('.')) {
    return next();
  }
  
  const indexPath = path.join(clientPath, 'index.html');
  if (require('fs').existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send("Frontend build not found. Please run 'npm run build' in the client directory.");
  }
});

// Error Handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[SERVER ERROR]', err);
  
  // Handle Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'File too large' });
  }

  if (err.message === 'Request aborted') {
    console.warn('[DEPLOYMENT] Client aborted request (likely timeout or connection closed)');
    // Don't send response if headers already sent
    if (!res.headersSent) {
      return res.status(499).json({ message: 'Client Closed Request' });
    }
    return;
  }

  res.status(err.status || 500).json({ 
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

export default app;
