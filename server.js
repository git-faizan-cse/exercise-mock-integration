const jsonServer = require('json-server');
const { v4: uuidv4 } = require('uuid');

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults({ logger: true });

const AUTH_TOKEN = 'seatbase-interview-token';

// Auth
server.use((req, res, next) => {
  const auth = req.headers['authorization'];
  if (!auth || auth !== `Bearer ${AUTH_TOKEN}`) {
    return res.status(401).json({
      schemas: ['urn:ietf:params:scim:api:messages:2.0:Error'],
      status: 401,
      detail: 'Unauthorized',
    });
  }
  next();
});

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.use((req, res, next) => {
  if (req.method === 'POST' && req.path === '/users') {
    const db = router.db.getState();
    const duplicate = db.users.find((u) => u.userName === req.body.userName);
    if (duplicate) {
      return res.status(409).json({
        schemas: ['urn:ietf:params:scim:api:messages:2.0:Error'],
        status: 409,
        detail: 'User already exists',
      });
    }
    req.body.id = `usr_${uuidv4().split('-')[0]}`;
    req.body.active = true;
    req.body.userType = req.body.userType ?? 'Member';
    req.body.meta = { created: new Date().toISOString() };
  }

  if (req.method === 'PATCH' && req.path.startsWith('/users/')) {
    req.body.meta = { lastModified: new Date().toISOString() };
  }

  next();
});

server.use(router);

server.listen(3001, () => {
  console.log('Seatbase API running on http://localhost:3001');
  console.log(`Auth token: ${AUTH_TOKEN}`);
});
