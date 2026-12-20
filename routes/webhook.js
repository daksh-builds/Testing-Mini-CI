import { Router } from "express";
import dotenv from "dotenv";
import { HmacFunction } from "../controllers/Hmac.js";

const router = Router();

router.post("/webhook", HmacFunction, async (req, res) => {

  console.log("Webhook received");
  
  

  res.status(201).json({ received: true });

});
export default router;
