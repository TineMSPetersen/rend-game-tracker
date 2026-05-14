import type { Request, Response } from "express-serve-static-core";
import ammoModel from "../models/gameplay/mech/ammoModel.ts";
import gunModel from "../models/gameplay/mech/gunModel.ts";
import meleeModel from "../models/gameplay/mech/meleeModel.ts";
import consumableModel from "../models/gameplay/character/consumablesModel.ts";

const GunList = async (
  req: Request,
  res: Response,
): Promise<Response | void> => {
  try {
    const guns = await gunModel.find();

    res.json({
      success: true,
      guns
    })
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

const MeleeList = async (
  req: Request,
  res: Response,
): Promise<Response | void> => {
  try {
    const melee = await meleeModel.find();

    res.json({
      success: true,
      melee
    })
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

const AmmoList = async (
  req: Request,
  res: Response,
): Promise<Response | void> => {
  try {
    const ammo = await ammoModel.find();

    res.json({
      success: true,
      ammo
    })
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

const ConsumableList = async (
  req: Request,
  res: Response,
): Promise<Response | void> => {
  try {
    const consumables = await consumableModel.find();

    res.json({
      success: true,
      consumables
    })
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

export { GunList, MeleeList, AmmoList, ConsumableList }