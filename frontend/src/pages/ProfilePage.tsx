import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, LogOut, User } from 'lucide-react';
import { PageContainer, PageLoader } from '@/components/common';
import { Button } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';
import { formatDate } from '@/utils/formatters';

export default function ProfilePage() {
  const { user, isAuthenticated, isStaticMode, loading, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? '');
  const [academicYear, setAcademicYear] = useState(
    user?.academicYear ? String(user.academicYear) : '',
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setAcademicYear(user.academicYear ? String(user.academicYear) : '');
    }
  }, [user]);

  if (loading) return <PageLoader message="Loading profile…" />;

  if (isStaticMode) {
    return (
      <PageContainer
        title="Profile"
        description="Manage your DevPath student profile."
      >
        <div className="max-w-lg rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          <p>
            DevPath is currently running in <strong>static demo mode</strong>. No account is required, and progress is saved locally in your browser.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <PageContainer title="Profile" description="Sign in to view and update your account.">
        <div className="max-w-lg rounded-xl border border-border bg-card p-6 text-center space-y-4">
          <p className="text-sm text-muted-foreground">You are not signed in.</p>
          <div className="flex justify-center gap-2">
            <Button asChild size="sm">
              <Link to="/login" state={{ from: '/profile' }}>Sign In</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSavedMessage(null);

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        academicYear: academicYear ? Number(academicYear) : null,
      });
      setSavedMessage('Profile updated successfully.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <PageContainer
      title="Your Profile"
      description="Manage your student account details."
    >
      <div className="max-w-xl rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
            <User className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-bold text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">
              {user.email} · Joined {formatDate(user.createdAt)}
            </p>
          </div>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-xs text-destructive" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {savedMessage && (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-700" role="status">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <span>{savedMessage}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="profile-name" className="text-sm font-medium text-foreground">
              Full name
            </label>
            <input
              id="profile-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-year" className="text-sm font-medium text-foreground">
              Academic year
            </label>
            <select
              id="profile-year"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Not specified</option>
              <option value="1">Year 1</option>
              <option value="2">Year 2</option>
              <option value="3">Year 3</option>
              <option value="4">Year 4</option>
              <option value="5">Year 5</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </Button>

            <Button type="button" variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </Button>
          </div>
        </form>
      </div>
    </PageContainer>
  );
}
