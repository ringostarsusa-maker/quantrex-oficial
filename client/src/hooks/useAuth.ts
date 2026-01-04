import { trpc } from "@/lib/trpc";

const OAUTH_PORTAL_URL = import.meta.env.VITE_OAUTH_PORTAL_URL || "";
const APP_ID = import.meta.env.VITE_APP_ID || "";

export function useAuth() {
  const { data: user, isLoading, error, refetch } = trpc.auth.me.useQuery();
  const logoutMutation = trpc.auth.logout.useMutation();

  const loginUrl = `${OAUTH_PORTAL_URL}?app_id=${APP_ID}`;

  const logout = async () => {
    await logoutMutation.mutateAsync();
    window.location.href = "/";
  };

  return {
    user: user ?? null,
    isLoading,
    error,
    loginUrl,
    logout,
    refetch,
    isAuthenticated: !!user,
  };
}
