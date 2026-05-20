const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const usersDB = {
  users: [
    { username: 'admin', password: '$2b$10$u7rICx7RjSF5xOveUxpghu1xHJ8UmShlLp/UNiyP75uKKXFwPuTEi', roles: [5150, 1984] }
  ]
};

const handleLogin = async (req, res) => {
  const { user, pwd } = req.body;
  if (!user || !pwd) return res.status(400).json({ message: 'Username and password are required.' });
  const foundUser = usersDB.users.find(person => person.username === user);
  if (!foundUser) return res.sendStatus(401);
  const match = await bcrypt.compare(pwd, foundUser.password);
  if (match) {
    const roles = foundUser.roles;
    const accessToken = jwt.sign(
      { UserInfo: { username: foundUser.username, roles } },
      process.env.ACCESS_TOKEN_SECRET || 'dev_secret',
      { expiresIn: '15m' }
    );
    res.json({ accessToken, note: 'Use this token as Bearer token for admin API routes.' });
  } else {
    res.sendStatus(401);
  }
};

module.exports = { handleLogin };
