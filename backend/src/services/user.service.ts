import type { UserModel } from "../models/user.models.js";
import type { UserRepository } from "../repositories/user.repository.js";


export class UserService {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    getAllUsers():UserModel[]{
        return this.userRepository.getAllUsers()
    }


}