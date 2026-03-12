import express from "express";
const router = express.Router();

router.get("/send", (req, res) => {
  res.send("this is the message endpoint");
});

export default router;
