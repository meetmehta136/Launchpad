import request from 'supertest';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

// Mock environment variables for testing
process.env.JWT_SECRET = 'test_jwt_secret';
process.env.MONGO_URI = 'mongodb://localhost:27017/test_launchpad';

// Import routes
import userRoute from '../routes/user.route.js';
import jobRoute from '../routes/job.route.js';
import companyRoute from '../routes/company.route.js';
import applicationRoute from '../routes/application.route.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

describe('API Health Check', () => {
    test('GET /health should return 200', async () => {
        const response = await request(app)
            .get('/health')
            .expect(200);
        
        expect(response.body.status).toBe('healthy');
        expect(response.body.timestamp).toBeDefined();
    });
});

describe('User Routes', () => {
    test('POST /api/v1/user/register should validate required fields', async () => {
        const response = await request(app)
            .post('/api/v1/user/register')
            .send({})
            .expect(400);
        
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('missing');
    });

    test('POST /api/v1/user/login should validate required fields', async () => {
        const response = await request(app)
            .post('/api/v1/user/login')
            .send({})
            .expect(400);
        
        expect(response.body.success).toBe(false);
    });
});

describe('Job Routes', () => {
    test('GET /api/v1/job/search should accept query parameters', async () => {
        const response = await request(app)
            .get('/api/v1/job/search')
            .query({ keyword: 'developer', location: 'bangalore' })
            .expect(200);
        
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.jobs)).toBe(true);
    });

    test('POST /api/v1/job/generate-description should validate required fields', async () => {
        const response = await request(app)
            .post('/api/v1/job/generate-description')
            .send({})
            .expect(400);
        
        expect(response.body.success).toBe(false);
        expect(response.body.message).toContain('required');
    });
});

describe('Company Routes', () => {
    test('GET /api/v1/company/get should return companies', async () => {
        const response = await request(app)
            .get('/api/v1/company/get')
            .expect(200);
        
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.companies)).toBe(true);
    });
});

describe('Application Routes', () => {
    test('GET /api/v1/application/get should require authentication', async () => {
        const response = await request(app)
            .get('/api/v1/application/get')
            .expect(401);
        
        expect(response.body.success).toBe(false);
    });
});

describe('Error Handling', () => {
    test('Non-existent route should return 404', async () => {
        const response = await request(app)
            .get('/api/v1/nonexistent')
            .expect(404);
    });

    test('Invalid JSON should be handled gracefully', async () => {
        const response = await request(app)
            .post('/api/v1/user/register')
            .set('Content-Type', 'application/json')
            .send('invalid json')
            .expect(400);
    });
});

describe('CORS Configuration', () => {
    test('Should include CORS headers', async () => {
        const response = await request(app)
            .get('/health')
            .expect(200);
        
        expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
});

export default app;
