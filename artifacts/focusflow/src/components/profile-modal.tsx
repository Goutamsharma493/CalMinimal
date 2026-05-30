import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Check } from "lucide-react";
import { useProfile } from "@/lib/profile";
import { AvatarPicker } from "./avatar-picker";
import { AVATARS } from "./avatars";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfileModal({ open, onClose }: ProfileModalProps) {
  const { profile, setProfile } = useProfile();
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(profile.age);
  const [avatarId, setAvatarId] = useState(profile.avatarId);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setName(profile.name);
      setAge(profile.age);
      setAvatarId(profile.avatarId);
      setSaved(false);
    }
  }, [open, profile]);

  function handleSave() {
    setProfile({ name, age, avatarId });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  }

  const currentAvatar = AVATARS.find((a) => a.id === avatarId) ?? AVATARS[0];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm mx-auto"
          >
            <div className="glass-card rounded-2xl border border-white/10 shadow-2xl shadow-primary/10 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-3">
                <h2 className="text-base font-semibold text-white">Your Profile</h2>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-5 pb-5 flex flex-col gap-5">
                {/* Large avatar preview */}
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-lg shadow-primary/20">
                    <currentAvatar.svg />
                  </div>
                </div>

                {/* Avatar picker */}
                <AvatarPicker selected={avatarId} onSelect={setAvatarId} />

                {/* Divider */}
                <div className="h-px bg-white/5" />

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    maxLength={32}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition"
                  />
                </div>

                {/* Age */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-muted-foreground font-medium">Age</label>
                  <input
                    value={age}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "");
                      if (Number(v) <= 120) setAge(v);
                    }}
                    placeholder="Your age"
                    inputMode="numeric"
                    maxLength={3}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition"
                  />
                </div>

                {/* Save button */}
                <motion.button
                  onClick={handleSave}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    saved
                      ? "bg-green-500/20 border border-green-500/30 text-green-400"
                      : "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                  }`}
                >
                  {saved ? (
                    <>
                      <Check className="w-4 h-4" /> Saved!
                    </>
                  ) : (
                    "Save Profile"
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
