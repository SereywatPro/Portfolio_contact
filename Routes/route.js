const express = require("express");
const route = express.Router();
const contactController = require("../Controllers/contact");
const rateLimit = require("../Middleware/rateLimit");
route.post("/contact", rateLimit("portfolio:contact", 3, 10, true), contactController.contact);
// route.post("/contact", contactController.contact);

module.exports = route;
