import { useState, ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Calendar, CheckCircle2, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";
import { useProfile } from "@/lib/profile";
import { ProfileModal } from "./profile-modal";
import { AVATARS } from "./avatars";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const { profile } = useProfile();

  const navItems = [
    { href: "/", label: "Planner", icon: LayoutDashboard },
    { href: "/tasks", label: "Tasks", icon: CheckCircle2 },
    { href: "/events", label: "Events", icon: Calendar },
  ];

  const avatar = AVATARS.find((a) => a.id === profile.avatarId) ?? AVATARS[0];
  const hasProfile = !!profile.name;

  return (
    <div className="min-h-[100dvh] w-full flex flex-col md:flex-row relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed -top-[20%] -left-[10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
      <div className="pointer-events-none fixed top-[60%] -right-[10%] w-[40%] h-[60%] bg-accent/10 blur-[120px] rounded-full mix-blend-screen" />

      {/* Sidebar Navigation */}
      <nav className="md:w-64 w-full md:min-h-[100dvh] p-4 flex flex-col gap-8 glass-panel z-10 sticky top-0 md:relative">

        {/* Profile / Logo button */}
        <button
          onClick={() => setProfileOpen(true)}
          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/5 transition-all group w-full text-left"
          title="Edit profile"
        >
          {/* Avatar */}
          <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-white/10 group-hover:border-primary/40 shadow-lg shadow-primary/10 transition-all shrink-0">
            <avatar.svg />
            {/* hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <span className="text-[8px] text-white font-semibold">Edit</span>
            </div>
          </div>

          {/* Name / app title */}
          <div className="flex flex-col min-w-0">
            {hasProfile ? (
              <>
                <span className="text-sm font-semibold text-white truncate leading-tight">
                  {profile.name}
                </span>
                <span className="text-[10px] text-muted-foreground leading-tight">
                  {profile.age ? `Age ${profile.age}` : "FocusFlow"}
                </span>
              </>
            ) : (
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 tracking-tight">
                FocusFlow
              </span>
            )}
          </div>
        </button>

        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 hide-scrollbar px-2 md:px-0">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className="relative group cursor-pointer">
                  <div
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative z-10 ${
                      isActive
                        ? "text-white font-medium"
                        : "text-muted-foreground hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <item.icon className={`w-5 h-5 transition-colors ${isActive ? "text-primary" : ""}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 w-full max-w-[1400px] mx-auto z-10 relative">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>

      {/* Profile modal */}
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
}
