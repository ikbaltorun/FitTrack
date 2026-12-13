import { Redirect } from "expo-router";
import { Yukleniyor } from "../components/UI";
import { useAuth } from "../context/AuthContext";

export default function Index() {
  const { user, loading, registering } = useAuth();

  if (loading || registering) {
    return <Yukleniyor />;
  }

  return <Redirect href={user ? "/dashboard" : "/giris"} />;
}
