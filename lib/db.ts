// Native implementation
import * as SQLite from "expo-sqlite";

export interface Product {
    id: number;
    productName: string;
    quantity: number;
    price: number;
    category: string;
    image: string | null;
    createdAt: string;
}

let dbInstance: SQLite.SQLiteDatabase | null = null;

export const db = {
    async getAllAsync<T>(query: string): Promise<T[]> {
        if (!dbInstance) {
            dbInstance = await SQLite.openDatabaseAsync("products.db");
        }
        return dbInstance.getAllAsync<T>(query);
    },

    async getFirstAsync<T>(query: string, params?: any[]): Promise<T | undefined> {
        if (!dbInstance) {
            dbInstance = await SQLite.openDatabaseAsync("products.db");
        }
        return dbInstance.getFirstAsync<T>(query, params);
    },

    async runAsync(query: string, params?: any[]): Promise<{ lastInsertRowId: number }> {
        if (!dbInstance) {
            dbInstance = await SQLite.openDatabaseAsync("products.db");
        }
        return dbInstance.runAsync(query, params);
    },

    async execAsync(query: string): Promise<void> {
        if (!dbInstance) {
            dbInstance = await SQLite.openDatabaseAsync("products.db");
        }
        return dbInstance.execAsync(query);
    },
};

