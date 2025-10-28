// Web implementation using localStorage
export interface Product {
    id: number;
    productName: string;
    quantity: number;
    price: number;
    category: string;
    image: string | null;
    createdAt: string;
}

let webDatabase: Product[] = [];

// Load from localStorage
try {
    const stored = localStorage.getItem("products_db");
    if (stored) {
        webDatabase = JSON.parse(stored);
    }
} catch (error) {
    console.error("Error loading web database:", error);
}

export const db = {
    async getAllAsync<T>(query: string): Promise<T[]> {
        return webDatabase as T[];
    },

    async getFirstAsync<T>(query: string, params?: any[]): Promise<T | undefined> {
        const id = params?.[0];
        if (!id) return undefined;
        return webDatabase.find((p) => p.id === id) as T | undefined;
    },

    async runAsync(query: string, params?: any[]): Promise<{ lastInsertRowId: number }> {
        if (query.includes("INSERT INTO products")) {
            const newProduct: Product = {
                id: webDatabase.length + 1,
                productName: params![0],
                quantity: parseInt(params![1]),
                price: parseFloat(params![2]),
                category: params![3],
                image: params![4] || null,
                createdAt: new Date().toISOString(),
            };
            webDatabase.push(newProduct);
            localStorage.setItem("products_db", JSON.stringify(webDatabase));
            return { lastInsertRowId: newProduct.id };
        }

        if (query.includes("UPDATE products SET quantity")) {
            const quantity = params![0];
            const id = params![1];
            webDatabase = webDatabase.map((p) =>
                p.id === id ? { ...p, quantity } : p
            );
            localStorage.setItem("products_db", JSON.stringify(webDatabase));
            return { lastInsertRowId: id };
        }

        if (query.includes("UPDATE products SET productName")) {
            const id = params![5];
            webDatabase = webDatabase.map((p) =>
                p.id === id
                    ? {
                          ...p,
                          productName: params![0],
                          quantity: parseInt(params![1]),
                          price: parseFloat(params![2]),
                          category: params![3],
                          image: params![4] || null,
                      }
                    : p
            );
            localStorage.setItem("products_db", JSON.stringify(webDatabase));
            return { lastInsertRowId: id };
        }

        if (query.includes("DELETE FROM products")) {
            const id = params![0];
            webDatabase = webDatabase.filter((p) => p.id !== id);
            localStorage.setItem("products_db", JSON.stringify(webDatabase));
            return { lastInsertRowId: id };
        }

        return { lastInsertRowId: 0 };
    },

    async execAsync(query: string): Promise<void> {
        // CREATE TABLE is a no-op for web storage
        console.log("Web execAsync:", query);
    },
};

