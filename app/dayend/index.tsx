import { View, Text, Platform, Linking } from "react-native";
import { Stack } from "expo-router";

function DayEndWeb() {
  return (
    <View style={{ flex: 1 }}>
      <iframe
        src="/dayend/index.html"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
        }}
        title="Day End Cash"
      />
    </View>
  );
}

function DayEndNative() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "#0a0908" }}>
      <Text style={{ fontSize: 48, marginBottom: 16 }}>💰</Text>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "#f4ece2", marginBottom: 8 }}>
        Day End Cash
      </Text>
      <Text style={{ color: "#a89a8b", textAlign: "center", marginBottom: 24 }}>
        Open the day-end cash reconciliation tool in your browser.
      </Text>
      <View style={{ backgroundColor: "#17130f", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#2b2219" }}>
        <Text style={{ color: "#ff9500", fontFamily: "monospace" }}>
          /dayend/index.html
        </Text>
      </View>
    </View>
  );
}

export default function DayEndScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Day End Cash",
          headerShown: true,
          headerStyle: {
            backgroundColor: "#0a0908",
          },
          headerTintColor: "#ff9500",
        }}
      />
      {Platform.OS === "web" ? <DayEndWeb /> : <DayEndNative />}
    </>
  );
}
