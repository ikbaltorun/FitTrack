import { Redirect, Stack } from "expo-router";

import { Yukleniyor } from "../../components/UI";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function AuthLayout() {
  const { user, loading, registering } = useAuth();
  const { colors } = useTheme();

  if (loading) return <Yukleniyor />;

  if (user && !registering) {
    return <Redirect href="/dashboard" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  );
}
