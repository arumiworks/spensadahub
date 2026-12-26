import { useMutation, useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CalendarDays,
  CheckCheck,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  FileBarChart2,
  FolderKanban,
  Heart,
  Home,
  Inbox,
  KeyRound,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { ROLE_LABELS } from "../../../shared/constants/school";
import { formatWibDate } from "../../../shared/lib/wib";
import { apiRequest, queryClient } from "../../lib/api";
import { useAppSession } from "../../lib/auth-context";
import { useRouter } from "../../lib/router";
import { Modal } from "../ui/Modal";
import { RoleBadge } from "../ui/StatusBadge";
import { useToast } from "../ui/ToastProvider";
import { CommandPalette } from "./CommandPalette";

interface NotificationItem {
  id: string;
  type: string;
  title: string;
  body: string;
  linkPath: string;
  isRead: boolean;
  createdAt: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: typeof Home;
  badge?: number;
  matchPrefix?: boolean;
}

export function AppShell({ children }: { children: ReactNode }) {
  const { user, brand, taxonomies, selectedYearId, setSelectedYearId, logout } = useAppSession();
  const { pathname, navigate } = useRouter();
  const { toast } = useToast();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setNotifOpen(false);
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { data: notifData } = useQuery({
    queryKey: ["notifications"],
    queryFn: () =>
      apiRequest<{ unreadCount: number; items: NotificationItem[] }>("/api/notifications"),
    refetchInterval: 90_000,
  });

  const { data: myTasksBadge } = useQuery({
    queryKey: ["my-tasks-badge", selectedYearId],
    queryFn: () =>
      apiRequest<Array<{ status: string }>>(
        `/api/tasks?mine=1&academicYearId=${encodeURIComponent(selectedYearId)}`,
      ),
    enabled: Boolean(selectedYearId),
  });

  const markReadMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/notifications/${id}/read`, { method: "POST" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => apiRequest("/api/notifications/read-all", { method: "POST" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const changePwMutation = useMutation({
    mutationFn: () =>
      apiRequest("/api/auth/change-password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: currentPassword || undefined,
          newPassword,
        }),
      }),
    onSuccess: () => {
      toast("success", "Password updated");
      setPasswordModalOpen(false);
      setCurrentPassword("");
      setNewPassword("");
    },
    onError: (err: Error) => {
      toast("error", "Could not update password", err.message);
    },
  });

  const activeMyTaskCount =
    myTasksBadge?.filter((t) => t.status !== "done" && t.status !== "cancelled").length ?? 0;

  const isManager = user?.role === "super_admin" || user?.role === "coordinator";
  const isSuperAdmin = user?.role === "super_admin";

  const portalNav: NavItem[] = [
    { label: "Overview", href: "/", icon: Home },
    { label: "Templates", href: "/templates", icon: LayoutGrid, matchPrefix: true },
    { label: "Packs", href: "/packs", icon: Layers, matchPrefix: true },
    { label: "Events", href: "/events", icon: CalendarDays, matchPrefix: true },
    { label: "Calendar", href: "/calendar", icon: Calendar },
    {
      label: "My tasks",
      href: "/my-tasks",
      icon: CheckSquare,
      badge: activeMyTaskCount > 0 ? activeMyTaskCount : undefined,
    },
    { label: "Favorites", href: "/favorites", icon: Heart },
    { label: "Brand kit", href: "/brand-kit", icon: Palette },
    { label: "Guide", href: "/guide", icon: BookOpen },
  ];

  const managementNav: NavItem[] = isManager
    ? [
        { label: "Dashboard", href: "/admin", icon: BarChart3 },
        { label: "Manage templates", href: "/admin/templates", icon: FolderKanban },
        { label: "Manage tasks", href: "/admin/tasks", icon: CheckSquare },
        { label: "Requests", href: "/admin/requests", icon: Inbox },
        { label: "Taxonomies", href: "/admin/taxonomies", icon: Layers },
        { label: "Reports", href: "/admin/reports", icon: FileBarChart2 },
      ]
    : [];

  const adminNav: NavItem[] = isSuperAdmin
    ? [
        { label: "Users", href: "/admin/users", icon: Users },
        { label: "Settings", href: "/admin/settings", icon: Settings },
      ]
    : [];

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.href === "/admin") return pathname === "/admin";
    if (item.matchPrefix) return pathname === item.href || pathname.startsWith(`${item.href}/`);
    return pathname === item.href;
  };

  const handleNavClick = (href: string) => {
    setMobileDrawerOpen(false);
    navigate(href);
  };

  const logoSrc = brand?.logoAssetId
    ? `/api/assets/${brand.logoAssetId}`
    : "/icons/logo-spensada.svg";

  const userInitials = (user?.name ?? "SP")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const renderNavGroup = (title: string, items: NavItem[], forceExpanded = false) => {
    if (items.length === 0) return null;
    const isMini = collapsed && !forceExpanded;
    return (
      <div>
        {!isMini ? (
          <p className="px-4 pb-2 text-[12px] tracking-[0.32px] text-[#c6c6c6]">{title}</p>
        ) : null}
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              title={isMini ? item.label : undefined}
              className={`flex min-h-10 w-full items-center gap-3 px-4 text-left text-[14px] transition-colors ${
                active
                  ? "bg-[#393939] font-semibold text-white"
                  : "font-normal text-[#c6c6c6] hover:bg-[#353535] hover:text-white"
              } ${isMini ? "justify-center px-0" : ""}`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!isMini ? <span className="min-w-0 flex-1 truncate">{item.label}</span> : null}
              {!isMini && item.badge !== undefined ? (
                <span className="bg-[#0f62fe] px-1.5 py-0.5 text-[12px] leading-none text-white">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f4f4f4] text-[#161616]">
      <aside
        className={`no-print sticky top-0 hidden h-screen shrink-0 flex-col bg-[#161616] text-white transition-all duration-150 lg:flex ${
          collapsed ? "w-12" : "w-64"
        }`}
      >
        <div className="flex h-12 items-center justify-between gap-2 px-3">
          <button
            type="button"
            onClick={() => handleNavClick("/")}
            className="flex min-w-0 items-center gap-3 text-left"
          >
            <img
              src={logoSrc}
              alt="SMP Negeri 1 Dawe"
              className="h-6 w-6 shrink-0 object-contain"
            />
            {!collapsed ? (
              <p className="truncate text-[14px] font-semibold text-white">
                {brand?.appTitle ?? "SPENSADA HUB"}
              </p>
            ) : null}
          </button>
          {!collapsed ? (
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className="flex h-8 w-8 shrink-0 items-center justify-center text-[#c6c6c6] transition-colors hover:bg-[#353535] hover:text-white"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="sr-only"
              aria-label="Expand sidebar"
            >
              Expand
            </button>
          )}
        </div>

        {collapsed ? (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="mx-auto mt-1 flex h-10 w-10 items-center justify-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white"
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        ) : null}

        <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto py-4">
          {renderNavGroup("Portal", portalNav)}
          {renderNavGroup("Publication", managementNav)}
          {renderNavGroup("Admin", adminNav)}
        </nav>

        <div className="shrink-0 p-3">
          {!collapsed && user ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#393939] text-[12px] text-white">
                  {userInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] text-white">{user.name}</p>
                  <RoleBadge role={user.role} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(true)}
                  className="flex h-10 flex-1 items-center justify-center gap-2 text-[14px] text-[#c6c6c6] hover:bg-[#353535] hover:text-white"
                >
                  <KeyRound className="h-4 w-4" /> Password
                </button>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="flex h-10 flex-1 items-center justify-center gap-2 text-[14px] text-[#c6c6c6] hover:bg-[#353535] hover:text-white"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => logout()}
              title="Sign out"
              className="flex h-10 w-full items-center justify-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </aside>

      {mobileDrawerOpen ? (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[rgb(22_22_22_/_0.5)]"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-[#161616] text-white">
            <div className="flex h-12 items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <img src={logoSrc} alt="" className="h-6 w-6 object-contain" />
                <p className="text-[14px] font-semibold">{brand?.appTitle ?? "SPENSADA HUB"}</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex h-10 w-10 items-center justify-center text-white hover:bg-[#353535]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-6 overflow-y-auto py-4">
              {renderNavGroup("Portal", portalNav, true)}
              {renderNavGroup("Publication", managementNav, true)}
              {renderNavGroup("Admin", adminNav, true)}
            </nav>
            {user ? (
              <div className="space-y-3 p-4">
                <p className="text-[14px] text-[#c6c6c6]">
                  {user.name}, {ROLE_LABELS[user.role]}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      setPasswordModalOpen(true);
                    }}
                    className="ds-btn-secondary flex-1"
                  >
                    Change password
                  </button>
                  <button type="button" onClick={() => logout()} className="ds-btn-primary flex-1">
                    Sign out
                  </button>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-12 items-center justify-between gap-3 bg-[#161616] px-4 text-white">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center text-white hover:bg-[#353535] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-8 w-full max-w-md items-center gap-2 bg-[#262626] px-3 text-[14px] text-[#c6c6c6] hover:bg-[#353535]"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="truncate">Search templates, events, and tasks</span>
              <kbd className="ml-auto hidden text-[12px] text-[#8d8d8d] sm:inline">Ctrl K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-1">
            {taxonomies?.academicYears.length ? (
              <select
                aria-label="Academic year"
                value={selectedYearId}
                onChange={(e) => setSelectedYearId(e.target.value)}
                className="hidden h-8 max-w-[160px] bg-[#262626] px-2 text-[14px] text-white sm:block"
              >
                {taxonomies.academicYears.map((y) => (
                  <option key={y.id} value={y.id}>
                    {y.name}
                    {y.isActive ? " (active)" : ""}
                  </option>
                ))}
              </select>
            ) : null}

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex h-10 w-10 items-center justify-center text-white hover:bg-[#353535]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {(notifData?.unreadCount ?? 0) > 0 ? (
                  <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center bg-[#0f62fe] px-1 text-[10px] text-white">
                    {notifData?.unreadCount}
                  </span>
                ) : null}
              </button>

              {notifOpen ? (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 z-40 mt-1 w-80 max-w-[calc(100vw-2rem)] overflow-hidden bg-white text-[#161616] shadow-lg sm:w-96">
                    <div className="flex items-center justify-between px-4 py-3">
                      <p className="text-[14px] font-semibold">Notifications</p>
                      {(notifData?.unreadCount ?? 0) > 0 ? (
                        <button
                          type="button"
                          onClick={() => markAllReadMutation.mutate()}
                          className="inline-flex items-center gap-1 text-[14px] text-[#0f62fe] hover:underline"
                        >
                          <CheckCheck className="h-4 w-4" /> Mark all read
                        </button>
                      ) : null}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {!notifData?.items.length ? (
                        <p className="px-4 py-6 text-[14px] text-[#525252]">No notifications.</p>
                      ) : (
                        notifData.items.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              if (!n.isRead) markReadMutation.mutate(n.id);
                              setNotifOpen(false);
                              navigate(n.linkPath || "/");
                            }}
                            className={`block w-full px-4 py-3 text-left hover:bg-[#e8e8e8] ${
                              n.isRead ? "bg-white" : "bg-[#edf5ff]"
                            }`}
                          >
                            <p className="text-[14px] font-semibold text-[#161616]">{n.title}</p>
                            <p className="mt-1 text-[14px] text-[#525252]">{n.body}</p>
                            <p className="mt-1 text-[12px] text-[#6f6f6f]">
                              {formatWibDate(n.createdAt, "datetime")}
                            </p>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </header>

        {!isOnline ? (
          <div className="no-print flex items-center justify-center gap-2 bg-[#fff1f1] px-4 py-2 text-[14px] text-[#161616]">
            <WifiOff className="h-4 w-4" />
            You are offline. Showing the last loaded data.
          </div>
        ) : null}

        <main className="mx-auto w-full min-w-0 max-w-[1584px] flex-1 overflow-x-hidden px-4 py-6 pb-24 lg:px-8 lg:pb-10">
          {children}
        </main>

        <nav className="no-print fixed inset-x-0 bottom-0 z-30 flex items-center justify-around bg-[#161616] px-2 py-1 lg:hidden">
          {[
            { label: "Overview", href: "/", icon: Home },
            { label: "Templates", href: "/templates", icon: LayoutGrid },
            { label: "Calendar", href: "/calendar", icon: Calendar },
            { label: "Tasks", href: "/my-tasks", icon: CheckSquare, badge: activeMyTaskCount },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            return (
              <button
                key={tab.href}
                type="button"
                onClick={() => navigate(tab.href)}
                className={`relative flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 text-[12px] ${
                  active ? "font-semibold text-white" : "font-normal text-[#c6c6c6]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {tab.badge && tab.badge > 0 ? (
                  <span className="absolute top-1 right-4 flex h-4 min-w-4 items-center justify-center bg-[#0f62fe] px-1 text-[10px] text-white">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="Change password"
        subtitle={user?.email}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            changePwMutation.mutate();
          }}
          className="space-y-4"
        >
          {user?.hasPassword ? (
            <div>
              <label className="ds-label" htmlFor="current-password">
                Current password
              </label>
              <input
                id="current-password"
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="ds-input"
              />
            </div>
          ) : null}
          <div>
            <label className="ds-label" htmlFor="new-password">
              New password
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="ds-input"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="ds-btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={changePwMutation.isPending} className="ds-btn-primary">
              {changePwMutation.isPending ? "Saving" : "Save password"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function BackButton({ to, label = "Back" }: { to: string; label?: string }) {
  const { navigate } = useRouter();
  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      className="no-print ds-btn-ghost min-h-10 px-0 text-[14px]"
    >
      <ChevronLeft className="h-4 w-4" />
      {label}
    </button>
  );
}

export function Breadcrumb({ items }: { items: Array<{ label: string; to?: string }> }) {
  const { navigate } = useRouter();
  return (
    <nav className="no-print flex flex-wrap items-center gap-2 text-[14px] text-[#525252]">
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          {idx > 0 ? <ChevronRight className="h-4 w-4 text-[#8d8d8d]" /> : null}
          {item.to ? (
            <button
              type="button"
              onClick={() => navigate(item.to!)}
              className="text-[#0f62fe] hover:underline"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-[#161616]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
