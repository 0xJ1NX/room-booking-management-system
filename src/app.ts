import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes';
import roomRoutes from './routes/roomRoutes';
import bookingRoutes from './routes/bookingRoutes';
import adminRoutes from './routes/adminRoutes';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

/* Swagger Setup */
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Room Booking API',
            version: '1.0.0',
            description: 'API for Room Booking Management System',
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));


/* API Routes (v1) */
const apiV1 = express.Router();
apiV1.use('/auth', authRoutes);
apiV1.use('/rooms', roomRoutes);
apiV1.use('/bookings', bookingRoutes);
apiV1.use('/admin', adminRoutes);

app.use('/api/v1', apiV1);

/* Global Error Handler */
app.use(errorHandler);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date() });
});

export default app;
