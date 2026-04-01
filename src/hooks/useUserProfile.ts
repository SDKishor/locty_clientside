import { useState, useEffect } from "react";

export interface UserProfile {
  name: string;
  avatar: string;
  email: string;
  joinDate: string;
}

const STORAGE_KEY = "cyberprep-profile";

const defaultProfile: UserProfile = {
  name: "Cyber Cadet",
  avatar: "",
  email: "",
  joinDate: new Date().toISOString(),
};

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { return JSON.parse(stored); } catch { return { ...defaultProfile }; }
    }
    const p = { ...defaultProfile, joinDate: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    return p;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  return { profile, updateProfile };
}
