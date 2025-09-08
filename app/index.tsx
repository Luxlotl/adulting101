// app/index.tsx
import { useEffect } from "react";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    router.replace("/login"); // force login first
  }, []);

  return null; // nothing here, just redirects
}
