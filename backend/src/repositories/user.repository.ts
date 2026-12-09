import type {UserModel}  from "../models/user.models.js";


export class UserRepository {
    private users: UserModel[] = [{ id: "1", name: "John Doe", email: "john.doe@discente.com", telephone: "123456789", course: "Computer Science", createdAt: new Date()},{ id: "2", name: "Jane Smith", email: "jane.smith@discente.com", telephone: "987654321", course: "Mathematics", createdAt: new Date() }];

  

    getAllUsers(): UserModel[] {
        return this.users;
    }



}