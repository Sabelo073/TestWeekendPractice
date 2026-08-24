import { useState } from "react";
import { KeyboardAvoidingView, Pressable, StyleSheet, Text, TextInput } from "react-native"
import {
    SafeAreaView,
} from "react-native-safe-area-context";
function Home({ navigation }) {
    const [userName, setUserName] = useState("")
    const [userPass, setUserPass] = useState("")
    const [message, setMessage] = useState("")

    const username = "admin"
    const password = "1234"

    const handleUserName = (text) => {
        setUserName(text)
    }

    const handleUserPass = (text) => {
        setUserPass(text)
    }

    const checkUser = () => {
        if (userName.trim().toLowerCase() !== username || userPass.trim() !== password) {
            setMessage("Please enter valid credentials")
        } else {
            setMessage("")
            navigation.navigate("ClothingPage")
        }
    }


    return (
        <>
            <KeyboardAvoidingView>
                <SafeAreaView>
                    <Text>UserName:</Text>
                    <TextInput
                        placeholder="enter your username"
                        onChangeText={handleUserName}
                        value={userName}
                    />

                    <Text>Password:</Text>
                    <TextInput placeholder="enter password"
                        onChangeText={handleUserPass}
                        value={userPass}
                        keyboardType="numeric"
                        secureTextEntry />


                    <Pressable onPress={checkUser}>
                        <Text>
                            LogIn
                        </Text>
                    </Pressable>
                    <Text style={styles.container}>{message}</Text>
                </SafeAreaView>
            </KeyboardAvoidingView>
        </>
    )
}
const styles = StyleSheet.create({
    container: {
        color: "Blue",
        borderRadius: 15,
        backgroundColor: "gray"
    }
})

export default Home