import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../lib/db";

interface Product {
    id: number;
    productName: string;
    quantity: number;
    price: number;
    category: string;
    image: string | null;
    createdAt: string;
}

export default function SingleProduct() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const productId = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [editModalVisible, setEditModalVisible] = useState(false);

    // Edit form states
    const [editName, setEditName] = useState("");
    const [editQuantity, setEditQuantity] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [editCategory, setEditCategory] = useState("");
    const [editImage, setEditImage] = useState<string | null>(null);
    const [updating, setUpdating] = useState(false);

    // Quantity adjustment
    const [adjustQuantity, setAdjustQuantity] = useState(0);

    useEffect(() => {
        if (productId) {
            fetchProduct();
        }
    }, [productId]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const result = await db.getFirstAsync<Product>(
                'SELECT * FROM products WHERE id = ?',
                [parseInt(productId)]
            );

            if (result) {
                setProduct(result);
                setEditName(result.productName);
                setEditQuantity(result.quantity.toString());
                setEditPrice(result.price.toString());
                setEditCategory(result.category);
                setEditImage(result.image);
                setAdjustQuantity(result.quantity);
            } else {
                Alert.alert("Error", "Product not found");
                router.back();
            }
            setLoading(false);
        } catch (error) {
            console.error("❌ Error fetching product:", error);
            Alert.alert("Error", "Failed to load product");
            setLoading(false);
        }
    };

    const handleIncrement = () => {
        setAdjustQuantity(prev => prev + 1);
    };

    const handleDecrement = () => {
        if (adjustQuantity > 0) {
            setAdjustQuantity(prev => prev - 1);
        }
    };

    const handleUpdateQuantity = async () => {
        if (!product) return;

        try {
            await db.runAsync(
                'UPDATE products SET quantity = ? WHERE id = ?',
                [adjustQuantity, product.id]
            );

            Alert.alert("Success", "Quantity updated successfully!");
            fetchProduct();
        } catch (error) {
            console.error("❌ Error updating quantity:", error);
            Alert.alert("Error", "Failed to update quantity");
        }
    };

    const handleDelete = () => {
        if (!product) return;

        Alert.alert(
            "Delete Product",
            `Are you sure you want to delete "${product.productName}"? This action cannot be undone.`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await db.runAsync('DELETE FROM products WHERE id = ?', [product.id]);

                            Alert.alert("Success", "Product deleted successfully!", [
                                { text: "OK", onPress: () => router.back() }
                            ]);
                        } catch (error) {
                            console.error("❌ Error deleting product:", error);
                            Alert.alert("Error", "Failed to delete product");
                        }
                    },
                },
            ]
        );
    };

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

        if (!result.canceled) {
            setEditImage(result.assets[0].uri);
        }
    };

    const handleUpdate = async () => {
        if (!editName.trim() || !editQuantity || !editPrice || !editCategory) {
            Alert.alert("Error", "Please fill all required fields");
            return;
        }

        if (!product) return;

        try {
            setUpdating(true);

            await db.runAsync(
                `UPDATE products 
         SET productName = ?, quantity = ?, price = ?, category = ?, image = ?
         WHERE id = ?`,
                [
                    editName.trim(),
                    parseInt(editQuantity),
                    parseFloat(editPrice),
                    editCategory,
                    editImage,
                    product.id
                ]
            );

            Alert.alert("Success", "Product updated successfully!");
            setEditModalVisible(false);
            fetchProduct();
        } catch (error) {
            console.error("❌ Error updating product:", error);
            Alert.alert("Error", "Failed to update product");
        } finally {
            setUpdating(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0077cc" />
                    <Text style={styles.loadingText}>Loading product...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!product) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle-outline" size={60} color="#ff4444" />
                    <Text style={styles.errorText}>Product not found</Text>
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <Text style={styles.backButtonText}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={28} color="#000" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Product</Text>
                    <TouchableOpacity onPress={() => setEditModalVisible(true)}>
                        <Ionicons name="create-outline" size={28} color="#0077cc" />
                    </TouchableOpacity>
                </View>

                {/* Product Image */}
                <View style={styles.imageContainer}>
                    {product.image ? (
                        <Image source={{ uri: product.image }} style={styles.productImage} />
                    ) : (
                        <View style={[styles.productImage, styles.placeholderImage]}>
                            <Ionicons name="image-outline" size={80} color="#ccc" />
                        </View>
                    )}
                </View>

                {/* Product Info */}
                <View style={styles.infoSection}>
                    <Text style={styles.productName}>{product.productName}</Text>

                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>
                            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </Text>
                    </View>

                    <Text style={styles.sectionTitle}>Description:</Text>
                    <Text style={styles.description}>
                        {product.productName} - A quality product from our inventory.
                        This item is currently in stock and ready for sale.
                    </Text>

                    {/* Price & Stock Info */}
                    <View style={styles.priceStockContainer}>
                        <View style={styles.priceBox}>
                            <Text style={styles.priceLabel}>Price</Text>
                            <Text style={styles.priceValue}>{formatCurrency(product.price)}</Text>
                        </View>
                        <View style={styles.stockBox}>
                            <Text style={styles.stockLabel}>In Stock</Text>
                            <Text style={styles.stockValue}>{product.quantity} units</Text>
                        </View>
                    </View>

                    {/* Total Value */}
                    <View style={styles.totalValueBox}>
                        <Text style={styles.totalLabel}>Total Inventory Value</Text>
                        <Text style={styles.totalValue}>
                            {formatCurrency(product.price * product.quantity)}
                        </Text>
                    </View>

                    {/* Added Date */}
                    <View style={styles.dateContainer}>
                        <Ionicons name="calendar-outline" size={16} color="#666" />
                        <Text style={styles.dateText}>Added on {formatDate(product.createdAt)}</Text>
                    </View>
                </View>

                {/* Quantity Adjustment Section */}
                <View style={styles.adjustmentSection}>
                    <Text style={styles.adjustmentTitle}>Adjust Quantity</Text>
                    <View style={styles.adjustmentControls}>
                        <TouchableOpacity
                            style={styles.adjustButton}
                            onPress={handleDecrement}
                        >
                            <Ionicons name="remove" size={24} color="#fff" />
                        </TouchableOpacity>

                        <View style={styles.quantityDisplay}>
                            <Text style={styles.quantityText}>{adjustQuantity}</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.adjustButton}
                            onPress={handleIncrement}
                        >
                            <Ionicons name="add" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    {adjustQuantity !== product.quantity && (
                        <TouchableOpacity
                            style={styles.saveQuantityButton}
                            onPress={handleUpdateQuantity}
                        >
                            <Text style={styles.saveQuantityText}>Save Quantity</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={handleDelete}
                    >
                        <Ionicons name="trash-outline" size={20} color="#fff" />
                        <Text style={styles.deleteButtonText}>Delete Product</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Edit Modal */}
            <Modal
                visible={editModalVisible}
                animationType="slide"
                transparent={false}
                onRequestClose={() => setEditModalVisible(false)}
            >
                <SafeAreaView style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                            <Ionicons name="close" size={28} color="#000" />
                        </TouchableOpacity>
                        <Text style={styles.modalTitle}>Edit Product</Text>
                        <View style={{ width: 28 }} />
                    </View>

                    <ScrollView style={styles.modalContent}>
                        {/* Product Name */}
                        <Text style={styles.label}>Product Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter product name"
                            value={editName}
                            onChangeText={setEditName}
                        />

                        {/* Quantity */}
                        <Text style={styles.label}>Quantity</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter quantity"
                            keyboardType="numeric"
                            value={editQuantity}
                            onChangeText={setEditQuantity}
                        />

                        {/* Price */}
                        <Text style={styles.label}>Price (₦)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter price"
                            keyboardType="numeric"
                            value={editPrice}
                            onChangeText={setEditPrice}
                        />

                        {/* Category */}
                        <Text style={styles.label}>Category</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter category"
                            value={editCategory}
                            onChangeText={setEditCategory}
                        />

                        {/* Product Image */}
                        <Text style={styles.label}>Product Image</Text>
                        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                            {editImage ? (
                                <Image source={{ uri: editImage }} style={styles.imagePreview} />
                            ) : (
                                <View style={styles.imagePlaceholder}>
                                    <Ionicons name="image" size={30} color="#0077cc" />
                                    <Text style={styles.imageText}>Tap to upload</Text>
                                </View>
                            )}
                        </TouchableOpacity>

                        {/* Save Button */}
                        <TouchableOpacity
                            style={[styles.saveButton, updating && styles.saveButtonDisabled]}
                            onPress={handleUpdate}
                            disabled={updating}
                        >
                            {updating ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.saveButtonText}>Save Changes</Text>
                            )}
                        </TouchableOpacity>
                    </ScrollView>
                </SafeAreaView>
            </Modal>

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push("/AddProduct")}
            >
                <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: "#666",
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    errorText: {
        fontSize: 18,
        color: "#666",
        marginTop: 10,
        marginBottom: 20,
    },
    backButton: {
        backgroundColor: "#0077cc",
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 8,
    },
    backButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "700",
    },
    imageContainer: {
        backgroundColor: "#fff",
        padding: 20,
        alignItems: "center",
    },
    productImage: {
        width: "100%",
        height: 300,
        borderRadius: 12,
        resizeMode: "contain",
    },
    placeholderImage: {
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    infoSection: {
        backgroundColor: "#fff",
        padding: 20,
        marginTop: 10,
    },
    productName: {
        fontSize: 26,
        fontWeight: "700",
        color: "#000",
        marginBottom: 10,
    },
    categoryBadge: {
        backgroundColor: "#e6f2ff",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: "flex-start",
        marginBottom: 15,
    },
    categoryText: {
        color: "#0077cc",
        fontSize: 13,
        fontWeight: "600",
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#000",
        marginTop: 10,
        marginBottom: 8,
    },
    description: {
        fontSize: 15,
        color: "#666",
        lineHeight: 22,
        textAlign: "justify",
    },
    priceStockContainer: {
        flexDirection: "row",
        marginTop: 20,
        gap: 15,
    },
    priceBox: {
        flex: 1,
        backgroundColor: "#e8f5e9",
        padding: 15,
        borderRadius: 12,
    },
    priceLabel: {
        fontSize: 13,
        color: "#666",
        marginBottom: 5,
    },
    priceValue: {
        fontSize: 20,
        fontWeight: "700",
        color: "#2e7d32",
    },
    stockBox: {
        flex: 1,
        backgroundColor: "#e3f2fd",
        padding: 15,
        borderRadius: 12,
    },
    stockLabel: {
        fontSize: 13,
        color: "#666",
        marginBottom: 5,
    },
    stockValue: {
        fontSize: 20,
        fontWeight: "700",
        color: "#0077cc",
    },
    totalValueBox: {
        backgroundColor: "#fff3e0",
        padding: 15,
        borderRadius: 12,
        marginTop: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    totalLabel: {
        fontSize: 14,
        color: "#666",
    },
    totalValue: {
        fontSize: 20,
        fontWeight: "700",
        color: "#f57c00",
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 15,
        gap: 6,
    },
    dateText: {
        fontSize: 13,
        color: "#666",
    },
    adjustmentSection: {
        backgroundColor: "#fff",
        padding: 20,
        marginTop: 10,
    },
    adjustmentTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 15,
        textAlign: "center",
    },
    adjustmentControls: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
    },
    adjustButton: {
        backgroundColor: "#ff6347",
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
    },
    quantityDisplay: {
        backgroundColor: "#f0f0f0",
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 12,
        minWidth: 100,
        alignItems: "center",
    },
    quantityText: {
        fontSize: 24,
        fontWeight: "700",
    },
    saveQuantityButton: {
        backgroundColor: "#4caf50",
        padding: 15,
        borderRadius: 12,
        marginTop: 15,
        alignItems: "center",
    },
    saveQuantityText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    actionButtons: {
        padding: 20,
        paddingBottom: 100,
    },
    deleteButton: {
        backgroundColor: "#ff4444",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        borderRadius: 12,
        gap: 10,
    },
    deleteButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#fff",
    },
    modalHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "700",
    },
    modalContent: {
        flex: 1,
        padding: 20,
    },
    label: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        backgroundColor: "#f9f9f9",
    },
    imagePicker: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        height: 200,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f9f9f9",
        marginBottom: 20,
    },
    imagePlaceholder: {
        alignItems: "center",
    },
    imageText: {
        marginTop: 8,
        color: "#0077cc",
        fontSize: 14,
    },
    imagePreview: {
        width: "100%",
        height: "100%",
        borderRadius: 10,
    },
    saveButton: {
        backgroundColor: "#0077cc",
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 10,
        marginBottom: 30,
    },
    saveButtonDisabled: {
        backgroundColor: "#aaa",
    },
    saveButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 30,
        backgroundColor: "#0077cc",
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
});