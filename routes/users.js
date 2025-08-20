var express = require('express');
var { expressjwt: jwt } = require("express-jwt");
var router = express.Router();

require('dotenv').config();


let secret = process.env.JWT_SECRET;

interface Users = {
  id: Number,
  userId: Number,
  title: String,
  description: String,
  status: [
    "pending",
    "in-progress",
    "completed"
  ],
  createdAt: Date,
  updatedAt: Date
}

const persistence = new Map<Users>(

);


/* GET users listing. */
router.get('/', jwt({ secret: secret, algorithms: ["HS256"] }), function(req, res, next) {
  if (!req.auth.admin) return res.sendStatus(401);
  res.sendStatus(200);
  res.send('respond with a resource users');
});

router.post('/', jwt({ secret: secret, algorithms: ["HS256"] }), (req, res) => {
  if (!req.auth.admin) return res.sendStatus(401);
  res.send('Got a POST request')
})

router.put('/user', jwt({ secret: secret, algorithms: ["HS256"] }), (req, res) => {
  if (!req.auth.admin) return res.sendStatus(401);
  res.send('Got a PUT request at /user')
})

router.delete('/user', jwt({ secret: secret, algorithms: ["HS256"] }), (req, res) => {
  if (!req.auth.admin) return res.sendStatus(401);
  res.send('Got a DELETE request at /user')
})


module.exports = router;
