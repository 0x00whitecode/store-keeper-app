import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="category" />
            <Stack.Screen name="AddProduct" />
            <Stack.Screen name="SaleCategory" />
            <Stack.Screen name="AdminCategory" />
            <Stack.Screen name="productCatalog" />
            <Stack.Screen name="SingleProduct" />
        </Stack>
    );
}
