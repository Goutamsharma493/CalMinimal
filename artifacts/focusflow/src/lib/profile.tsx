import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface Profile {
  name: string;
  age: string;
  avatarId: string;
}

const DEFAULT_PROFILE: Profile = {
  name: "",
  age: "",
  avatarId: "av1",
};

interface ProfileContextType {
  profile: Profile;
  setProfile: (p: Profile) => void;
}

const ProfileContext = createContext<ProfileContextType>({
  profile: DEFAULT_PROFILE,
  setProfile: () => {},
});

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<Profile>(() => {
    try {
      const stored = localStorage.getItem("focusflow-profile");
      return stored ? { ...DEFAULT_PROFILE, ...JSON.parse(stored) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const setProfile = (p: Profile) => {
    setProfileState(p);
    localStorage.setItem("focusflow-profile", JSON.stringify(p));
  };

  useEffect(() => {
    const stored = localStorage.getItem("focusflow-profile");
    if (stored) {
      try {
        setProfileState({ ...DEFAULT_PROFILE, ...JSON.parse(stored) });
      } catch {}
    }
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
