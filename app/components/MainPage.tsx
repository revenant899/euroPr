import { Link } from "expo-router";
import { Text, View } from "react-native";






export default function MainPage() {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>Головна сторінка</Text>
            <Link href="/components/CreateProtocol" style={{ marginTop: 20, fontSize: 18, color: "blue" }}>
                <Text>Створити протокол</Text>
            </Link>
        </View>
    );
}
