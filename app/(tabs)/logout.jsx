import { useEffect } from "react";
import { useRouter } from "expo-router";
import { logout } from "../../components/auth";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    logout();
    router.replace("/");
  }, []);

  return null;
}