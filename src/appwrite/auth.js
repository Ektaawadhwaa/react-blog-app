  
import conf from '../conf/conf.js';
import DatabaseService from './databaseService.js';
import { Client, Account, ID } from "appwrite"; 

export class AuthService {
    client = new Client();
    account; 
    databaseService
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client); 
        this.databaseService = new DatabaseService(this.client);
    }

    async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                // call another method 
                await this.databaseService.storeUserDataInCollection(userAccount.$id, email,name)
                return this.login({email, password});
            } else {
               return null;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email, password}) {
        try {
            return await this.account.createEmailSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout() {

        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite serive :: logout :: error", error);
        }
    }
  
 
async  getAllUsers() {
    try {
        return await  this.databaseService.getAllUsers(); // Call the backend function
    } catch (error) {
        throw error;
    }
}

// Add this function to your existing Service class

}

const authService = new AuthService();

export default authService

