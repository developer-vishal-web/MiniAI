"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "miniai_userId";

export default function useUserId() {
  const [userId, setUserId] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    let id = window.localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      window.localStorage.setItem(STORAGE_KEY, id);
    }
    setUserId(id);
  }, []);

  return userId;
}
