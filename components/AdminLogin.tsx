// Destination: components/AdminLogin.tsx
// Quiet admin sign-in link in the footer, so an admin can open the hidden
// calculator (and its Make public / Hide switch) on hisaabksa.com.
'use client';

import { useAuth } from '@/lib/useAuth';
import { signInWithGoogle, signOutUser } from '@/lib/firebase';

const linkStyle = {
  background: 'none',
  border: 0,
  padding: 0,
  color: 'rgba(255,255,255,.55)',
  fontSize: 12,
  cursor: 'pointer',
  textDecoration: 'underline',
} as const;

export default function AdminLogin() {
  const { user } = useAuth();
  return user ? (
    <button type="button" style={linkStyle} onClick={() => signOutUser()}>
      Signed in as {user.email} · Sign out
    </button>
  ) : (
    <button type="button" style={linkStyle} onClick={() => signInWithGoogle().catch(() => {})}>
      Admin login
    </button>
  );
}
