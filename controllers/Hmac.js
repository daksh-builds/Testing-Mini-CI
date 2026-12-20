import dotenv from "dotenv";
import {createHmac,timingSafeEqual} from "node:crypto";
dotenv.config();


//const hash = crypto.createHmac('sha256', secret).update(payload).digest('hex');
// using sha256 because it is a one way digest
//and also with the same input it creates the same hash

export async function HmacFunction(req, res, next) {
  const signatureHeader = req.headers["x-hub-signature-256"];

  if (!signatureHeader || !req.rawBody) {
    return res.status(401).send("Missing signature or payload");
  }
  const secret = process.env.secret;


  const hash='sha256='+createHmac('sha256',secret).update(req.rawBody).digest('hex');
//using buffer cause timeSafeEqual function which compares at a point time needs the raw bytes in constant
  const received= Buffer.from(signatureHeader.slice(7),'hex');
  const expected= Buffer.from(hash.slice(7),'hex');

  const isValid=expected.length===received.length&&timingSafeEqual(expected,received);
  if(!isValid){
   return res.status(403).json({ error: 'Invalid webhook signature' });

}
  next();

}
