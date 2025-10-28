import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { db } from "../lib/db";

const categories = ["electronic", "fashion", "Books", "Phone"];

interface Product {
    id: number;
    productName: string;
    quantity: number;
    price: number;
    category: string;
    image: string | null;
    createdAt: string;
}

export default function ProductCatalog() {
    const [selectedCategory, setSelectedCategory] = useState("electronic");
    const [searchQuery, setSearchQuery] = useState("");
    const [products, setProducts] = useState<Product[]>([]);
    const router = useRouter();

    // Function to fetch products from database
    const fetchProducts = async () => {
        try {
            const rows = await db.getAllAsync<Product>("SELECT * FROM products");
            setProducts(rows);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Refresh products when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    const handleBack = () => {
        router.back();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack}>
                    <Ionicons name="arrow-back" size={26} color="#000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Inventory</Text>
                <TouchableOpacity onPress={() => fetchProducts()}>
                    <Ionicons name="refresh" size={26} color="#0077cc" />
                </TouchableOpacity>
            </View>

            {/* Categories */}
            <View style={styles.categoryContainer}>
                {categories.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[
                            styles.categoryButton,
                            selectedCategory === cat && styles.activeCategory,
                        ]}
                        onPress={() => setSelectedCategory(cat)}
                    >
                        <Text
                            style={[
                                styles.categoryText,
                                selectedCategory === cat && styles.activeCategoryText,
                            ]}
                        >
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Search bar */}
            <View style={styles.searchContainer}>
                <Text style={styles.searchLabel}>Product</Text>
                <View style={styles.searchBar}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search product..."
                        placeholderTextColor="#888"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <Ionicons name="filter-outline" size={20} color="#666" />
                </View>
            </View>

            {/* Product Grid */}
            <FlatList
                data={products.filter((item) =>
                    item.productName.toLowerCase().includes(searchQuery.toLowerCase())
                )}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.productGrid}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.productCard}
                        onPress={() => router.push(`/SingleProduct?id=${item.id}`)}
                    >
                        {item.image ? (
                            <Image source={{ uri: item.image }} style={styles.productImage} />
                        ) : (
                            <View style={[styles.productImage, { backgroundColor: "#f0f0f0", justifyContent: "center", alignItems: "center" }]}>
                                <Ionicons name="image-outline" size={40} color="#ccc" />
                            </View>
                        )}
                        <Text style={styles.productName}>{item.productName}</Text>
                        <TouchableOpacity style={styles.addButton}>
                            <Ionicons name="add" size={20} color="#fff" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
            />

            {/* Floating Add Button */}
            <TouchableOpacity style={styles.fab} onPress={() => router.push("/AddProduct")}>
                <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f7f7",
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: "600",
    },
    categoryContainer: {
        flexDirection: "row",
        justifyContent: "flex-start",
        marginVertical: 8,
        flexWrap: "wrap",
        gap: 8,
    },
    categoryButton: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        backgroundColor: "#d6e4f0",
        borderRadius: 8,
    },
    activeCategory: {
        backgroundColor: "#0077cc",
    },
    categoryText: {
        color: "#000",
        fontSize: 14,
    },
    activeCategoryText: {
        color: "#fff",
    },
    searchContainer: {
        marginTop: 5,
    },
    searchLabel: {
        fontWeight: "600",
        marginBottom: 6,
    },
    searchBar: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#efefef",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        marginRight: 8,
    },
    productGrid: {
        marginTop: 10,
        paddingBottom: 80,
    },
    productCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        margin: 6,
        flex: 1,
        padding: 10,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        elevation: 3,
    },
    productImage: {
        width: 120,
        height: 100,
        borderRadius: 8,
        resizeMode: "contain",
    },
    productName: {
        fontWeight: "600",
        textAlign: "center",
        fontSize: 14,
        marginVertical: 8,
    },
    addButton: {
        backgroundColor: "#ff7f50",
        borderRadius: 6,
        padding: 6,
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
    },
});