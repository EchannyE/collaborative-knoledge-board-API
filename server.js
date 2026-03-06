import express from 'express';
import bodyParser from 'body-parser';
import helmet from 'helmet';
import dotenv from 'dotenv';
import routes from './src/routes/index.js';
import { sequelize } from './src/models/index.js';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import errorHandler from './src/middlewares/error.handler.js';
import { authLimiter, globalLimiter } from './src/middlewares/rate.limiter.js'
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100 
});

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(limiter);

// routes
app.use('/api', routes);
app.use('/api/auth', authLimiter);
app.use('/api', globalLimiter);

app.use(errorHandler);


const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Collaborative Knowledge Board API',
      version: '1.0.0',
      description: 'API documentation for the Collaborative Knowledge Board',
    },
    servers: [
      {
        url: 'http://localhost:8080/api',
      },
    ],
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', routes);





// db connection
sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

// Sync models with the database 
sequelize.sync({ alter: true })
  .then(() => console.log('Database synced'))
  .catch(err => console.error('Sync error:', err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});