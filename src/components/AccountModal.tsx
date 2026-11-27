import { User } from 'firebase/auth';
import { Check, Cloud, LogOut, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useState } from 'react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  isSyncing: boolean;
  syncError: string | null;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function AccountModal({
  isOpen,
  onClose,
  user,
  isSyncing,
  syncError,
  onSignInWithGoogle,
  onSignOut,
}: AccountModalProps) {
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleAuth = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await onSignInWithGoogle();
      onClose();
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in right now.';
      if (msg.includes('popup-closed-by-user')) {
        setLocalError('Sign-in popup was closed before finishing.');
      } else {
        setLocalError(
          'Could not complete Google sign-in. You can still use the app with local saving.',
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await onSignOut();
      onClose();
    } catch {
      setLocalError('Could not sign out right now. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const displayError = localError || syncError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#24211E]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#6E1D2E]">
              Optional Account
            </p>
            <h2
              id="account-modal-title"
              className="font-display text-2xl font-semibold text-[#24211E]"
            >
              {user ? 'Your Travel Account' : 'Sign up or sign in'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account window"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#57524C] hover:bg-[#EFE7DA] hover:text-[#24211E] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {user ? (
          <div className="space-y-5">
            <div className="bg-[#EFE7DA]/70 border border-[#DDD2C2] rounded-xl p-4 space-y-2">
              <div className="text-sm font-semibold text-[#24211E]">
                {user.displayName || 'Traveller'}
              </div>
              {user.email && (
                <div className="text-xs text-[#57524C]">{user.email}</div>
              )}
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#23533A] pt-1">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isSyncing
                    ? 'Syncing progress to your account...'
                    : 'Progress synced across devices'}
                </span>
              </div>
            </div>

            {displayError && (
              <p className="text-xs text-[#7C4A12] bg-[#FBF3E6] border border-[#E6CEA6] rounded-lg p-3">
                {displayError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
              An account is <strong className="font-semibold text-[#24211E]">completely optional</strong>. Your progress already saves automatically on this device without signing up.
            </p>

            <ul className="space-y-3 text-sm text-[#57524C]">
              <li className="flex items-start gap-2.5">
                <Cloud
                  className="w-4 h-4 text-[#6E1D2E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Create an account with Google if you want to back up your practised phrases and resume on another phone or computer.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="w-4 h-4 text-[#6E1D2E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Any phrases or exercises you have already completed on this device are merged automatically when you sign in.
                </span>
              </li>
            </ul>

            {displayError && (
              <p className="text-xs text-[#7C4A12] bg-[#FBF3E6] border border-[#E6CEA6] rounded-lg p-3">
                {displayError}
              </p>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={handleGoogleAuth}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>
                  {busy ? 'Signing in...' : 'Sign up / Sign in with Google'}
                </span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={onClose}
                className="w-full min-h-[44px] px-4 py-2 text-sm font-medium text-[#57524C] hover:text-[#24211E] hover:bg-[#EFE7DA] rounded-lg transition-colors cursor-pointer"
              >
                Continue without an account
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
