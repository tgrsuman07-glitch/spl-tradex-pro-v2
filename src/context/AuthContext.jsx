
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

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState("");
  const [authInitialized, setAuthInitialized] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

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

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      if (!authInitialized) return;

      if (!session?.user) {
        setProfile(null);
        setProfileError("");
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);
      setProfileError("");

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "public_user_id, full_name, email, account_status, registration_completed"
        )
        .eq("id", session.user.id)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error("Profile loading failed:", error.message);
        setProfile(null);
        setProfileError("Unable to load your account profile.");
      } else {
        setProfile(data);
        setProfileError("");
      }

      setProfileLoading(false);
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [session, authInitialized]);

  const loading = !authInitialized || profileLoading;

  const requestEmailOtp = useCallback(async (email) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      throw new Error("Please enter your email address.");
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: REDIRECT_URL,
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

      if (!user) {
        throw new Error("Please verify your email or sign in with Google first.");
      }

      if (normalizedName.length < 2) {
        throw new Error("Please enter your full name.");
      }

      if (password.length < 8) {
        throw new Error("Password must contain at least 8 characters.");
      }

      const { data, error } = await supabase.auth.updateUser({
        password,
        data: {
          full_name: normalizedName,
        },
      });

      if (error) throw error;

      const { error: completionError } = await supabase.rpc(
        "complete_spl_registration",
        {
          p_full_name: normalizedName,
        }
      );

      if (completionError) {
        throw completionError;
      }

      const { data: updatedProfile, error: profileFetchError } =
        await supabase
          .from("profiles")
          .select(
            "public_user_id, full_name, email, account_status, registration_completed"
          )
          .eq("id", data.user.id)
          .single();

      if (profileFetchError) {
        throw profileFetchError;
      }

      setUser(data.user);
      setProfile(updatedProfile);
      setProfileError("");

      return data.user;
    },
    [user]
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
        profile?.account_status === "active",
      requestEmailOtp,
      verifyEmailOtp,
      completeRegistration,
      signInWithPassword,
      signInWithGoogle,
      signOut,
    }),
    [
      session,
      user,
      profile,
      profileError,
      loading,
      requestEmailOtp,
      verifyEmailOtp,
      completeRegistration,
      signInWithPassword,
      signInWithGoogle,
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
