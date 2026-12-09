import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { UserRepository } from "../repositories/user.repository.js";

import { UserService } from "../services/user.service.js";

const userrepository = new UserRepository()
const userservice = new UserService(userrepository)
const usercontroller = new UserController(userservice)

const userRouter = Router()

userRouter.get("/",usercontroller.getAllUsers)

export default userRouter