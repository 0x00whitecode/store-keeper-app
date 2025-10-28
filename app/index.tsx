import React from "react";
import { Text, View, StyleSheet, ImageBackground, Dimensions, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
const { width, height } = Dimensions.get("window"); // device size for responsiveness

export default function Index() {
    const router = useRouter();
    return (
        <ImageBackground
            source={require("../assets/img/bg_img.png")}
            style={styles.background}
            imageStyle={styles.image}
            resizeMode="cover"
        >

            <View style={styles.logoContainer}>
                <Image
                    source={require("../assets/img/K.png")} // make sure filename matches exactly!
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>Welcome to Storekeeper</Text>
                <Text style={styles.subtitle}>Manage your inventory with ease</Text>

                {/* ✅ Fixed Button syntax */}
                <TouchableOpacity style={styles.buttonContainer} onPress={() => router.push("/category")}>
                    <Text style={styles.buttonText}>Open Sale </Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: width,
        height: height,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#046CB6",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)", // adds a subtle dark overlay
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        alignSelf: "flex-start", // background image starts from the left
        width: "100%",
        height: "100%",
    },
    logoContainer: {
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        borderRadius: 12,
    },
    logo: {
        width: width * 0.5, // responsive logo size
        height: height * 0.2,
        marginBottom: 15,
    },
    title: {
        color: "#fff",
        fontSize: width * 0.07,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 5,
    },
    subtitle: {
        color: "#fff",
        fontSize: width * 0.045,
        textAlign: "center",
        marginBottom: 20,
    },
    buttonContainer: {
        backgroundColor: "#F68770",
        borderRadius: 12,
        width: width * 0.7,
        paddingVertical: 16,
        alignItems: "center",
        elevation: 4, // adds subtle shadow on Android
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        marginTop:20
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        textTransform: "uppercase",
        backgroundColor:"none"
    },
});
