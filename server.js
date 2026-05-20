require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { logger } = require('./middleware/logEvents');
const errorHandler = require('./middleware/errorHandler');
const corsOptions = require('./config/corsOptions');

const app = express();
const PORT = process.env.PORT || 3500;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(logger);
app.use(cors(corsOptions));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/root'));
app.use('/products', require('./routes/products'));
app.use('/api/products', require('./routes/api/products'));
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));

app.all('*', (req, res) => {
  res.status(404).render('404', { title: '404 - Page Not Found' });
});

app.use(errorHandler);

app.listen(PORT, () => console.log(`Cavada Coffee server running on http://localhost:${PORT}`));
