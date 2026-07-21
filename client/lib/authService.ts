import { supabase } from './supabase';

export interface ChefSession {
  id: string;
  auth_id: string;
  cin: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
}

export async function registerChef(data: {
  cin: string;
  can: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  phone: string;
  email: string;
  password: string;
}): Promise<{ error: string | null }> {
  const { data: existing } = await supabase
    .from('user_chefs')
    .select('id')
    .eq('cin', data.cin)
    .maybeSingle();
  if (existing) {
    return { error: 'Ce CIN est déjà enregistré.' };
  }

  const { data: existingEmail } = await supabase
    .from('user_chefs')
    .select('id')
    .eq('email', data.email)
    .maybeSingle();
  if (existingEmail) {
    return { error: 'Cet email est déjà utilisé.' };
  }

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,
    options: {
      emailRedirectTo: `${window.location.origin}/email-confirmed`,
      data: {
        cin: data.cin,
        first_name: data.first_name,
        last_name: data.last_name,
      },
    },
  });
  if (authError || !authData.user) {
    return { error: authError?.message || 'Erreur lors de la création du compte.' };
  }

  const { error: insertError } = await supabase
    .from('user_chefs')
    .insert({
      cin: data.cin,
      can: data.can,
      first_name: data.first_name,
      last_name: data.last_name,
      date_of_birth: data.date_of_birth,
      phone: data.phone,
      email: data.email,
      auth_id: authData.user.id,
      role: 'member',
    });
  if (insertError) {
    console.error('Orphan auth user created, manual cleanup needed:', authData.user.id);
    return { error: insertError.message };
  }
  return { error: null };
}

export async function loginChef(
  email: string,
  password: string,
): Promise<{ error: string | null }> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: 'Email ou mot de passe incorrect.' };
  }
  return { error: null };
}

export async function logoutChef(): Promise<void> {
  await supabase.auth.signOut();
}

export async function getCurrentChef(): Promise<ChefSession | null> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return null;
  const { data } = await supabase
    .from('user_chefs')
    .select('id, auth_id, cin, first_name, last_name, email, role')
    .eq('auth_id', session.user.id)
    .maybeSingle();
  return data as ChefSession | null;
}

export async function isChefLoggedIn(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  return !!session;
}
