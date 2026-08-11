// DatabaseService.js
import conf from '../conf/conf.js';
import { Databases, ID } from "appwrite";

class DatabaseService {
    constructor(client) {
        this.databases = new Databases(client);
    }

    async storeUserDataInCollection(userId, email,name) {
        try {
            const documentId = ID.unique();
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                "657f6cb7d54a12dea05f",
                documentId,
              {  userId,
                email,
                name}
            );
        } catch (error) {
            console.error('Error storing user data:', error);
            throw error;
        }
    }

    async getAllUsers() {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                "657f6cb7d54a12dea05f"
            );
        } catch (error) {
            console.error('Error fetching user list:', error);
            throw error;
        }
    }
}

export default DatabaseService;
