import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    Image,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function Category() {
    const [passcode, setPasscode] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = () => {
        // Basic form validation
        if (!passcode.trim()) {
            setError("Please enter your passcode.");
            return;
        }
        if (!role) {
            setError("Please select your account type.");
            return;
        }

        setError(""); // clear previous errors

        // Simulated passcode check (you can change this logic)
        if (role === "admin" && passcode === "admin123") {
            router.push("/AdminCategory");
        } else if (role === "sales" && passcode === "sales123") {
            router.push("/SaleCategory");
        } else {
            Alert.alert("Invalid Credentials", "Please check your passcode or account type.");
        }
    };

    return (
        <ImageBackground
            source={require("../assets/img/bg_img.png")}
            style={styles.background}
            resizeMode="cover"
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.overlay}>
                        {/* Logo */}
                        <Image
                            source={require("../assets/img/K.png")}
                            style={styles.logo}
                            resizeMode="contain"
                        />

                        <Text style={styles.label}>Select your role to continue</Text>

                        {/* Error Message */}
                        {error ? <Text style={styles.errorText}>{error}</Text> : null}

                        {/* Passcode Input */}
                        <View style={styles.inputContainer}>
                            <FontAwesome5 name="lock" size={20} color="#046CB6" style={styles.icon} />
                            <TextInput
                                placeholder="Sales Passcode"
                                placeholderTextColor="#999"
                                value={passcode}
                                onChangeText={(text) => {
                                    setPasscode(text);
                                    if (error) setError("");
                                }}
                                secureTextEntry
                                style={styles.input}
                                returnKeyType="done"
                            />
                        </View>

                        {/* Account Type Dropdown */}
                        <View style={styles.pickerContainer}>
                            <FontAwesome name="users" size={20} color="#046CB6" style={styles.icon} />
                            <Picker
                                selectedValue={role}
                                onValueChange={(itemValue) => {
                                    setRole(itemValue);
                                    if (error) setError("");
                                }}
                                style={styles.picker}
                                dropdownIconColor="#046CB6"
                            >
                                <Picker.Item label="Account Type" value=""  enabled={false} />
                                <Picker.Item label="Admin" value="admin" />
                                <Picker.Item label="Sales" value="sales" />
                            </Picker>
                        </View>

                        {/* Login Button */}
                        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                            <Text style={styles.loginText}>Login</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: width,
        height: height,
        backgroundColor: "#046CB6",
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
    },
    overlay: {
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 30,
    },
    label: {
        color: "#E66A54",
        fontSize: 14,
        marginBottom: 10,
    },
    errorText: {
        color: "red",
        marginBottom: 10,
        fontSize: 13,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "90%",
        backgroundColor: "#fff",
        borderRadius: 8,
        marginBottom: 15,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: "#ccc",
        elevation: 2,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: "#333",
        marginLeft: 10,
        height: 50,
    },
    pickerContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "90%",
        backgroundColor: "#fff",
        borderRadius: 8,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#ccc",
        paddingHorizontal: 10,
        elevation: 2,
    },
    picker: {
        flex: 1,
        height: 50,
        color: "#333",
    },
    icon: {
        marginRight: 8,
    },
    loginButton: {
        width: "90%",
        backgroundColor: "#F68770",
        borderRadius: 8,
        paddingVertical: 16,
        alignItems: "center",
        elevation: 3,
    },
    loginText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        textTransform: "uppercase",
    },
});
