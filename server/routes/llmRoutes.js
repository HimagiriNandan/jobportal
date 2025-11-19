const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {getRecommendations, getResponses} = require("../controller/llamaController");

router.post("/recommendations", authMiddleware, getRecommendations);
router.get("/getResponses", authMiddleware, getResponses);

module.exports = router;