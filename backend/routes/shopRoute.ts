import express from "express"
import { AmmoList, ConsumableList, GunList, MeleeList } from "../controllers/shopController.ts";


const shopRouter = express.Router();

shopRouter.get('/gun', GunList);
shopRouter.get('/melee', MeleeList);
shopRouter.get('/ammo', AmmoList);
shopRouter.get('/consumable', ConsumableList);

export default shopRouter;