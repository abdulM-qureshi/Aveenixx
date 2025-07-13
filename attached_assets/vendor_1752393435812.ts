import express from "express";
const router = express.Router();
router.post("/register", async (req, res) => {
  const { name, email, storeName } = req.body;
  // Save to DB (mock)
  res.json({ success: true });
});
export default router;