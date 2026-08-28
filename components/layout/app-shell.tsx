import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface AppShellProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export function AppShell({ children, header }: AppShellProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "transparent" }} edges={["top"]}>
      {header}
      <View style={{ flex: 1 }}>{children}</View>
    </SafeAreaView>
  );
}
