const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const env = require('./config/env');
const { connectDB } = require('./config/db');
const logger = require('./utils/logger');

const authRoutes = require('./routes/auth.routes');
const aiRoutes = require('./routes/ai.routes');
const revisionRoutes = require('./routes/revision.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const mockRoutes = require('./routes/mock.routes');
const teacherRoutes = require('./routes/teacher.routes');

const app = express();
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/revision', revisionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/mock', mockRoutes);
app.use('/api/teacher', teacherRoutes);

app.use(express.static(path.resolve(process.cwd(), 'frontend')));

app.listen(env.PORT, async () => {
  await connectDB();
  logger.info(`Server running on ${env.PORT}`);
});
