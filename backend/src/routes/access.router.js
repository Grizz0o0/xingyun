const express = require('express');
const router = express.Router();
const {
    authentication,
    authenticationV2,
} = require('../middlewares/auth.middlewares');
const accessController = require('../controllers/access.controller');

router.post('/signup', accessController.signUp);
router.post('/login', accessController.login);
router.post('/logout', authentication, accessController.logout);
router.post(
    '/refresh-token',
    authenticationV2,
    accessController.handlerRefreshToken
);

module.exports = router;
