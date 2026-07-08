import { supabase } from "../supabaseClient";

/* ─────────────────────────────────────────────
   signUp
   Creates a Supabase auth user, then inserts a
   matching row into the public.profiles table.
───────────────────────────────────────────── */
export async function signUp(email, password, name, place, designation) {
  // Step 1 — create the auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    throw new Error(authError.message ?? "Sign-up failed. Please try again.");
  }

  const user = authData?.user;
  if (!user) {
    throw new Error("Sign-up succeeded but no user was returned. Check your email for a confirmation link.");
  }

  // Step 2 — create the profile row
  const { error: profileError } = await supabase.from("profiles").insert({
    id: user.id,
    name,
    place,
    designation,
    email,
  });

  if (profileError) {
    throw new Error(profileError.message ?? "Account created but profile setup failed. Please contact support.");
  }

  return user;
}

/* ─────────────────────────────────────────────
   signIn
───────────────────────────────────────────── */
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message ?? "Sign-in failed. Check your credentials and try again.");
  }

  return data.user;
}

/* ─────────────────────────────────────────────
   signOut
───────────────────────────────────────────── */
export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message ?? "Sign-out failed. Please try again.");
  }
}

/* ─────────────────────────────────────────────
   getCurrentUser
   Returns the logged-in user object, or null.
───────────────────────────────────────────── */
export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    return null;
  }

  return data.user;
}
