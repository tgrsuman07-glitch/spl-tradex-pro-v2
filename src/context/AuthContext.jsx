
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { supabase } from "../lib/supabase.js";

const AuthContext = createContext(null);

const REDIRECT_URL = window.location.origin;
const EMAIL_REDIRECT_URL = `${window.location.origin}/register`;

const PROFILE_FIELDS =
  "public_user_id, full_name, email, account_status, registration_completed";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);

  const [profile, setProfile] = useState(null);
  const [profileUserId, setProfileUserId] = useState(null);
  const [profileError, setProfileError] = useState("");

  const [authInitialized, setAuthInitialized] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (!mounted) return;

      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setAuthInitialized(true);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return;

        if (error) {
          console.error("Session check failed:", error.message);
        }

        setSession(data?.session ?? null);
        setUser(data?.session?.user ?? null);
        setAuthInitialized(true);
      })
      .catch((error) => {
        console.error("Session initialization failed:", error);

        if (mounted) {
          setAuthInitialized(true);
        }
      });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const refreshProfile = useCallback(async (userId) => {
    const targetUserId = userId || user?.id;

    if (!targetUserId) {
      setProfile(null);
      setProfileUserId(null);
      setProfileError("");
      return null;
    }

    setProfileLoading(true);
    setProfileError("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select(PROFILE_FIELDS)
        .eq("id", targetUserId)
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        throw new Error("Account profile not found.");
      }

      setProfile(data);
      setProfileUserId(targetUserId);
      setProfileError("");

      return data;
    } catch (error) {
      console.error("Profile loading failed:", error.message);

      setProfile(null);
      setProfileUserId(null);
      setProfileError("Unable to verify your account profile.");

      throw error;
    } finally {
      setProfileLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    let active = true;
    const currentUserId = session?.user?.id;

    if (!authInitialized) return undefined;

    if (!currentUserId) {
      setProfile(null);
      setProfileUserId(null);
      setProfileError("");
      setProfileLoading(false);

      return undefined;
    }

    setProfile(null);
    setProfileUserId(null);
    setProfileError("");
    setProfileLoading(true);

    const loadProfile = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select(PROFILE_FIELDS)
          .eq("id", currentUserId)
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          throw new Error("Account profile not found.");
        }

        if (!active) return;

        setProfile(data);
        setProfileUserId(currentUserId);
        setProfileError("");
      } catch (error) {
        if (!active) return;

        console.error("Profile loading failed:", error.message);
        setProfile(null);
        setProfileUserId(null);
        setProfileError("Unable to verify your account profile.");
      } finally {
        if (active) {
          setProfileLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [session?.user?.id, authInitialized]);

  const loading =
    !authInitialized ||
    profileLoading ||
    Boolean(
      session?.user?.id &&
      profileUserId !== session.user.id &&
      !profileError
    );

  const requestEmailOtp = useCallback(async (email) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      throw new Error("Please enter your email address.");
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: EMAIL_REDIRECT_URL,
      },
    });

    if (error) throw error;

    return { email: normalizedEmail };
  }, []);

  const verifyEmailOtp = useCallback(async (email, token) => {
    const normalizedEmail = email.trim().toLowerCase();
    const otp = token.trim();

    if (!/^\d{8}$/.test(otp)) {
      throw new Error("Please enter the valid 8-digit OTP.");
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email: normalizedEmail,
      token: otp,
      type: "email",
    });

    if (error) throw error;

    return data;
  }, []);

  const completeRegistration = useCallback(
    async (fullName, password) => {
      const normalizedName = fullName.trim();

      if (normalizedName.length < 2) {
        throw new Error("Please enter your full name.");
      }

      if (password.length < 8) {
        throw new Error("Password must contain at least 8 characters.");
      }

      const {
        data: { user: currentUser },
        error: currentUserError,
      } = await supabase.auth.getUser();

      if (currentUserError || !currentUser) {
        throw new Error("Please verify your email or sign in first.");
      }

      const { data, error } = await supabase.auth.updateUser({
        password,
        data: {
          full_name: normalizedName,
        },
      });

      if (error) throw error;

      const updatedUser = data.user;

      const { error: completionError } = await supabase.rpc(
        "complete_spl_registration",
        {
          p_full_name: normalizedName,
        }
      );

      if (completionError) throw completionError;

      const updatedProfile = await refreshProfile(updatedUser.id);

      setUser(updatedUser);

      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();

      if (currentSession) {
        setSession(currentSession);
      }

      return {
        user: updatedUser,
        profile: updatedProfile,
      };
    },
    [refreshProfile]
  );

  const signInWithPassword = useCallback(async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (error) throw error;

    return data;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: REDIRECT_URL,
        queryParams: {
          access_type: "offline",
          prompt: "select_account",
        },
      },
    });

    if (error) throw error;

    return data;
  }, []);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;

    setSession(null);
    setUser(null);
    setProfile(null);
    setProfileUserId(null);
    setProfileError("");
  }, []);

  const value = useMemo(
    () => ({
      session,
      user,
      profile,
      profileError,
      loading,
      isAuthenticated: Boolean(session?.user),
      isRegistrationComplete:
        profile?.registration_completed === true &&
        profile?.account_status === "active" &&
        profileUserId === session?.user?.id,
      requestEmailOtp,
      verifyEmailOtp,
      completeRegistration,
      signInWithPassword,
      signInWithGoogle,
      refreshProfile,
      signOut,
    }),
    [
      session,
      user,
      profile,
      profileUserId,
      profileError,
      loading,
      requestEmailOtp,
      verifyEmailOtp,
      completeRegistration,
      signInWithPassword,
      signInWithGoogle,
      refreshProfile,
      signOut,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
