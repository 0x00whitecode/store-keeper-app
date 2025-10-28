import { Feather } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Picker } from "@react-native-picker/picker";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Dimensions,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { db } from "../lib/db";

const { width } = Dimensions.get("window");

export default function AddProduct() {
    const router = useRouter();
    const [productName, setProductName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState<string | null>(null);

    // Initialize Database
    useEffect(() => {
        initDatabase();
    }, []);

    const initDatabase = async () => {
        try {
            await db.execAsync(`
                CREATE TABLE IF NOT EXISTS products (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    productName TEXT NOT NULL,
                    quantity INTEGER NOT NULL,
                    price REAL NOT NULL,
                    category TEXT NOT NULL,
                    image TEXT,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
                );
            `);

            console.log("✅ Database initialized successfully");
        } catch (error) {
            console.error(" Error initializing database:", error);
            Alert.alert("Database Error", "Failed to initialize database.");
        }
    };

    // Pick Image
    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert("Permission Required", "Please allow access to your gallery.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [4, 4],
            quality: 1,
        });

        if (!result.canceled) setImage(result.assets[0].uri);
    };

    // Save Product to Database
    const saveProductToDatabase = async (product: {
        productName: string;
        quantity: string;
        price: string;
        category: string;
        image: string | null;
    }) => {
        try {
            const result = await db.runAsync(
                `INSERT INTO products (productName, quantity, price, category, image)
                 VALUES (?, ?, ?, ?, ?)`,
                [
                    product.productName,
                    parseInt(product.quantity),
                    parseFloat(product.price),
                    product.category,
                    product.image || null,
                ]
            );
            console.log(" Product saved with ID:", result.lastInsertRowId);
            return true;
        } catch (error) {
            console.error(" Error saving product:", error);
            Alert.alert("Error", "Failed to save product to database.");
            return false;
        }
    };

    // Handle Form Submit
    const handleSubmit = async () => {
        if (!productName || !quantity || !price || !category) {
            Alert.alert("Error", "Please fill all required fields.");
            return;
        }

        const product = { productName, quantity, price, category, image };
        const success = await saveProductToDatabase(product);

        if (success) {
            // Haptic feedback only on native platforms
            if (Platform.OS !== "web") {
                try {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                } catch (error) {
                    // Haptics may not be available on all platforms
                }
            }

            Alert.alert("Success", "Product added successfully!");

            // Reset form
            setProductName("");
            setQuantity("");
            setPrice("");
            setCategory("");
            setImage(null);

            setTimeout(() => router.push("/SaleCategory"), 1000);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Ionicons
                    name="chevron-back"
                    size={30}
                    color="#046CB6"
                    onPress={() => router.push("/SaleCategory")}
                />
                <Feather name="package" size={24} color="#046CB6" />
                <Text style={styles.headerText}>Add Product</Text>
            </View>

            <Text style={styles.label}>Product Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter product name"
                placeholderTextColor="#999"
                value={productName}
                onChangeText={setProductName}
            />

            <Text style={styles.label}>Quantity</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter quantity"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={quantity}
                onChangeText={setQuantity}
            />

            <Text style={styles.label}>Price (₦)</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter price"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
            />

            <Text style={styles.label}>Category</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={category}
                    onValueChange={(value) => setCategory(value)}
                    style={styles.picker}
                >
                    <Picker.Item label="Select category" value="" />
                    <Picker.Item label="Electronics" value="electronics" />
                    <Picker.Item label="Clothing" value="clothing" />
                    <Picker.Item label="Accessories" value="accessories" />
                    <Picker.Item label="Groceries" value="groceries" />
                </Picker>
            </View>

            <Text style={styles.label}>Product Image (Optional)</Text>
            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.imagePreview} />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Feather name="image" size={30} color="#046CB6" />
                        <Text style={styles.imageText}>Tap to upload</Text>
                    </View>
                )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Add Product</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#fafafa",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 25,
    },
    headerText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#046CB6",
        marginLeft: 10,
    },
    label: {
        fontSize: 15,
        color: "#333",
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        backgroundColor: "#fff",
        marginBottom: 15,
        color: "#333",
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        marginBottom: 15,
        backgroundColor: "#fff",
    },
    picker: {
        height: 50,
        width: "100%",
    },
    imagePicker: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        height: width * 0.45,
        marginBottom: 25,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },
    imagePlaceholder: {
        alignItems: "center",
    },
    imageText: {
        marginTop: 8,
        color: "#046CB6",
        fontSize: 13,
    },
    imagePreview: {
        width: "100%",
        height: "100%",
        borderRadius: 10,
    },
    button: {
        backgroundColor: "#046CB6",
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
        elevation: 5,
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        textTransform: "uppercase",
    },
});