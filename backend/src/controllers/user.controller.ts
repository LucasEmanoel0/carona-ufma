import type { Request, Response } from "express";
import type { UserService } from "../services/user.service.js";

export class UserController {

    private userService: UserService;
    constructor(userService: UserService) {
        this.userService = userService;
    }

    getAllUsers=(req: Request, res: Response):void  => {
        const users = this.userService.getAllUsers();
        res.json(users);
    }
     }