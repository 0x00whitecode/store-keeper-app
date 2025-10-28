import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Dimensions,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../lib/db";

const { width, height } = Dimensions.get("window");

interface InventoryStats {
    totalAmount: number;
    totalStock: number;
    productCount: number;
}

export default function AdminCategory() {
    const router = useRouter();
    const [modalVisible, setModalVisible] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const [stats, setStats] = useState<InventoryStats>({
        totalAmount: 0,
        totalStock: 0,
        productCount: 0,
    });
    const [loading, setLoading] = useState(true);

    // Initialize Database
    useEffect(() => {
        initDatabase();
    }, []);

    // Refresh data when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            if (isInitialized) {
                fetchInventoryStats();
            }
        }, [isInitialized])
    );

    const initDatabase = async () => {
        try {
            // Create table if it doesn't exist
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
            setIsInitialized(true);

            // Fetch initial data
            fetchInventoryStats();
        } catch (error) {
            console.error("❌ Error initializing database:", error);
            setLoading(false);
        }
    };

    const fetchInventoryStats = async () => {
        if (!isInitialized) return;

        try {
            setLoading(true);

            // Get all products and calculate stats
            const products = await db.getAllAsync<{
                price: number;
                quantity: number;
            }>("SELECT * FROM products");

            const totalAmount = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
            const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
            const productCount = products.length;

            setStats({
                totalAmount,
                totalStock,
                productCount,
            });

            setLoading(false);
        } catch (error) {
            console.error("❌ Error fetching inventory stats:", error);
            setLoading(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <View style={styles.logoBox}>
                            <FontAwesome5 name="user-shield" size={24} color="#fff" />
                        </View>
                        <View>
                            <Text style={styles.welcomeText}>
                                <Text style={styles.bold}>welcome,</Text>
                            </Text>
                            <Text style={styles.subText}>
                                your have login in as <Text style={styles.role}>Admin</Text>
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Blue Summary Card */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Feather name="clipboard" size={16} color="#fff" />
                        <Text style={styles.cardTitle}>generate report</Text>
                    </View>

                    <Text style={styles.cardLabel}>Total Inventory Amount</Text>
                    <View style={styles.cardContent}>
                        {loading ? (
                            <ActivityIndicator size="small" color="#fff" />
                        ) : (
                            <>
                                <Text style={styles.amount}>
                                    {formatCurrency(stats.totalAmount)}
                                </Text>
                                <View style={styles.stockContainer}>
                                    <Feather name="trending-up" size={14} color="#fff" />
                                    <Text style={styles.stockLabel}>stock</Text>
                                    <Text style={styles.stockValue}>{stats.totalStock}</Text>
                                </View>
                            </>
                        )}
                    </View>

                    {/* Product Count */}
                    {!loading && (
                        <View style={styles.productCountContainer}>
                            <Feather name="package" size={12} color="#fff" />
                            <Text style={styles.productCountText}>
                                {stats.productCount} {stats.productCount === 1 ? 'product' : 'products'}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Sales Chart Section */}
                <Text style={styles.sectionTitle}>Sales chart</Text>
                <View style={styles.placeholderBox}>
                    <View style={styles.placeholderContent}>
                        <Feather name="bar-chart-2" size={40} color="#999" />
                        <Text style={styles.placeholderText}>Chart coming soon</Text>
                    </View>
                </View>

                {/* Admin Features Section */}
                <Text style={styles.sectionTitle}>Admin Features</Text>
                <View style={styles.adminFeatures}>
                    <TouchableOpacity 
                        style={styles.featureBox}
                        onPress={() => router.push("/productCatalog")}
                    >
                        <View style={styles.featureIcon}>
                            <Feather name="archive" size={24} color="#046CB6" />
                        </View>
                        <Text style={styles.featureTitle}>View Inventory</Text>
                        <Text style={styles.featureDescription}>Browse all products</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.featureBox}
                        onPress={() => router.push("/SaleCategory")}
                    >
                        <View style={[styles.featureIcon, { backgroundColor: "#E66A54" }]}>
                            <Feather name="users" size={24} color="#fff" />
                        </View>
                        <Text style={styles.featureTitle}>Sales Dashboard</Text>
                        <Text style={styles.featureDescription}>Switch to sales view</Text>
                    </TouchableOpacity>
                </View>

                {/* Product Section */}
                <Text style={styles.sectionTitle}>Recent Products</Text>
                <View style={styles.placeholderBox}>
                    <View style={styles.placeholderContent}>
                        <Feather name="grid" size={40} color="#999" />
                        <Text style={styles.placeholderText}>
                            {stats.productCount === 0
                                ? "No products yet. Tap + to add."
                                : `${stats.productCount} products in inventory`}
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Floating Add Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => setModalVisible(true)}
            >
                <Feather name="plus" size={26} color="#fff" />
            </TouchableOpacity>

            {/* Modal Popup */}
            <Modal
                transparent
                visible={modalVisible}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Choose an action</Text>

                        <TouchableOpacity
                            style={styles.modalOption}
                            onPress={() => {
                                setModalVisible(false);
                                router.push("/AddProduct");
                            }}
                        >
                            <Feather name="package" size={18} color="#046CB6" />
                            <Text style={styles.modalOptionText}>Add Product</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.modalOption}
                            onPress={() => {
                                setModalVisible(false);
                                router.push("/productCatalog");
                            }}
                        >
                            <Feather name="archive" size={18} color="#046CB6" />
                            <Text style={styles.modalOptionText}>View Inventory</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.modalOption}
                            onPress={() => {
                                setModalVisible(false);
                                router.push("/SaleCategory");
                            }}
                        >
                            <Feather name="users" size={18} color="#E66A54" />
                            <Text style={[styles.modalOptionText, { color: "#E66A54" }]}>Sales Dashboard</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.modalOption}
                            onPress={() => {
                                setModalVisible(false);
                                router.push("/productCatalog");
                            }}
                        >
                            <Feather name="refresh-cw" size={18} color="#046CB6" />
                            <Text style={styles.modalOptionText}>Refresh Data</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.modalOption, { borderTopWidth: 1, borderColor: "#eee" }]}
                            onPress={() => {
                                setModalVisible(false);
                                router.push("/");
                            }}
                        >
                            <Feather name="log-out" size={18} color="#E66A54" />
                            <Text style={[styles.modalOptionText, { color: "#E66A54" }]}>Logout</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fafafa",
    },
    scrollContainer: {
        padding: 16,
        paddingBottom: 100,
    },
    header: {
        marginTop: 20,
    },
    logoContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    logoBox: {
        backgroundColor: "#E66A54",
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },
    welcomeText: {
        color: "#333",
        fontSize: 16,
    },
    bold: {
        fontWeight: "bold",
    },
    subText: {
        fontSize: 13,
        color: "#666",
    },
    role: {
        color: "#E66A54",
        fontWeight: "600",
    },
    card: {
        backgroundColor: "#E66A54",
        borderRadius: 12,
        padding: 20,
        width: "100%",
        marginTop: 25,
        marginBottom: 25,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    cardTitle: {
        color: "#fff",
        fontSize: 13,
        marginLeft: 6,
    },
    cardLabel: {
        color: "#fff",
        fontSize: 15,
        marginBottom: 8,
    },
    cardContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    amount: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
    },
    stockContainer: {
        alignItems: "flex-end",
    },
    stockLabel: {
        color: "#fff",
        fontSize: 13,
    },
    stockValue: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
    },
    productCountContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: "rgba(255, 255, 255, 0.2)",
    },
    productCountText: {
        color: "#fff",
        fontSize: 13,
        marginLeft: 6,
        opacity: 0.9,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#000",
        marginBottom: 10,
    },
    placeholderBox: {
        height: 150,
        backgroundColor: "#eaeaea",
        borderRadius: 10,
        marginBottom: 30,
        justifyContent: "center",
        alignItems: "center",
    },
    placeholderContent: {
        alignItems: "center",
    },
    placeholderText: {
        marginTop: 10,
        color: "#666",
        fontSize: 14,
        textAlign: "center",
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 30,
        backgroundColor: "#E66A54",
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        elevation: 6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        backgroundColor: "#fff",
        width: width * 0.8,
        borderRadius: 12,
        paddingVertical: 20,
        paddingHorizontal: 16,
        elevation: 8,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 15,
        textAlign: "center",
        color: "#333",
    },
    modalOption: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 10,
    },
    modalOptionText: {
        fontSize: 16,
        color: "#046CB6",
        marginLeft: 10,
        fontWeight: "500",
    },
    adminFeatures: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20,
        gap: 10,
    },
    featureBox: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    featureIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#046CB6",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
    },
    featureTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginBottom: 4,
    },
    featureDescription: {
        fontSize: 12,
        color: "#666",
        textAlign: "center",
    },
});

