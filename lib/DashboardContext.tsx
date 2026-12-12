"use client";

import { asCaughtError } from "@/lib/errors";
import { afterEffect } from "@/lib/deferred";
import React, { createContext, useContext, useState, useEffect } from "react";
import {
  ShortLink,
  QRCodeItem,
  SharedFile,
  FormItem,
  TeamMember,
  mockLinks,
  mockQRCodes,
  mockFiles,
  mockForms,
  mockTeamMembers,
} from "@/lib/mockData";
import { workspaceApi, WorkspaceDetails, WorkspaceSummary } from "@/lib/workspaceApi";

interface ToastNotification {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface DashboardContextType {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  // Multi-Workspace
  activeWorkspace: string;
  setActiveWorkspace: (ws: string) => void;
  currentWorkspace: WorkspaceDetails | null;
  currentWorkspaceId: string | null;
  workspaceLogoUrl: string | null;
  workspaceBrandColor: string | null;
  activeWorkspaceRole: 'OWNER' | 'ADMIN' | 'EDITOR' | 'VIEWER';
  activeWorkspacePlan: 'FREE' | 'STARTER' | 'PRO' | 'BUSINESS';
  isWorkspaceOwner: boolean;
  userWorkspaces: WorkspaceSummary[];
  isLoadingWorkspace: boolean;
  switchWorkspace: (workspaceId: string) => Promise<void>;
  refreshWorkspace: () => Promise<void>;
  // Assets
  links: ShortLink[];
  addLink: (link: Omit<ShortLink, "id" | "clicks" | "createdAt">) => void;
  deleteLink: (id: string) => void;
  qrCodes: QRCodeItem[];
  addQRCode: (qr: Omit<QRCodeItem, "id" | "scans" | "createdAt">) => void;
  deleteQRCode: (id: string) => void;
  files: SharedFile[];
  addFile: (file: Omit<SharedFile, "id" | "downloads" | "createdAt">) => void;
  deleteFile: (id: string) => void;
  forms: FormItem[];
  addForm: (form: Omit<FormItem, "id" | "responsesCount" | "completionRate" | "createdAt" | "lastResponseAt">) => void;
  deleteForm: (id: string) => void;
  team: TeamMember[];
  addTeamMember: (member: Omit<TeamMember, "id" | "lastActive" | "joinedAt">) => void;
  deleteTeamMember: (id: string) => void;
  // Global toasts
  toasts: ToastNotification[];
  showToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

let toastCounter = 0;
function nextToastId(): string {
  toastCounter += 1;
  return `${Date.now().toString(36)}-${toastCounter}`;
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState("Mon Espace Blipzy");

  // Multi-workspace state
  const [currentWorkspace, setCurrentWorkspace] = useState<WorkspaceDetails | null>(null);
  const [currentWorkspaceId, setCurrentWorkspaceId] = useState<string | null>(null);
  const [userWorkspaces, setUserWorkspaces] = useState<WorkspaceSummary[]>([]);
  const [isLoadingWorkspace, setIsLoadingWorkspace] = useState(true);

  const fetchWorkspace = async (targetId?: string) => {
    try {
      const savedId =
        targetId ||
        (typeof window !== "undefined"
          ? localStorage.getItem("blipzy_active_workspace_id")
          : null) ||
        undefined;

      const data = await workspaceApi.getCurrentWorkspace(savedId);
      if (data?.workspace) {
        setCurrentWorkspace(data);
        setCurrentWorkspaceId(data.workspace.id);
        setActiveWorkspace(data.workspace.name);
        if (typeof window !== "undefined") {
          localStorage.setItem("blipzy_active_workspace_id", data.workspace.id);
        }
        if (data.workspaces && data.workspaces.length > 0) {
          setUserWorkspaces(data.workspaces);
        }
      }
    } catch (err) {
      console.warn("Erreur chargement workspace courant:", err);
    } finally {
      setIsLoadingWorkspace(false);
    }
  };

  useEffect(() => afterEffect(fetchWorkspace), []);

  const switchWorkspace = async (targetId: string) => {
    if (targetId === currentWorkspaceId) return;
    try {
      setIsLoadingWorkspace(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("blipzy_active_workspace_id", targetId);
      }
      const data = await workspaceApi.getCurrentWorkspace(targetId);
      if (data?.workspace) {
        setCurrentWorkspace(data);
        setCurrentWorkspaceId(data.workspace.id);
        setActiveWorkspace(data.workspace.name);
        if (data.workspaces && data.workspaces.length > 0) {
          setUserWorkspaces(data.workspaces);
        }
        showToast(`Espace « ${data.workspace.name} » activé !`);
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("blipzy:workspace-changed", {
              detail: { workspaceId: targetId },
            })
          );
        }
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      showToast(err?.message || "Impossible de changer d'espace.", "error");
    } finally {
      setIsLoadingWorkspace(false);
    }
  };

  const refreshWorkspace = async () => {
    await fetchWorkspace(currentWorkspaceId || undefined);
  };

  const activeWorkspaceRole = currentWorkspace?.currentUserRole || "OWNER";
  const activeWorkspacePlan = currentWorkspace?.plan || "FREE";
  const isWorkspaceOwner = currentWorkspace?.isOwner ?? (activeWorkspaceRole === "OWNER");
  const workspaceLogoUrl = currentWorkspace?.workspace?.logoUrl || null;
  const workspaceBrandColor = currentWorkspace?.workspace?.brandColor || null;

  // Apply workspace brand color dynamically across all dashboard elements
  useEffect(() => {
    if (typeof document !== "undefined") {
      if (workspaceBrandColor) {
        document.documentElement.style.setProperty("--workspace-accent", workspaceBrandColor);
        document.documentElement.style.setProperty("--color-neon-lime", workspaceBrandColor);
        document.documentElement.style.setProperty("--workspace-accent-hover", workspaceBrandColor);
      } else {
        document.documentElement.style.removeProperty("--workspace-accent");
        document.documentElement.style.removeProperty("--color-neon-lime");
        document.documentElement.style.removeProperty("--workspace-accent-hover");
      }
    }
  }, [workspaceBrandColor]);

  const [links, setLinks] = useState<ShortLink[]>(mockLinks);
  const [qrCodes, setQRCodes] = useState<QRCodeItem[]>(mockQRCodes);
  const [files, setFiles] = useState<SharedFile[]>(mockFiles);
  const [forms, setForms] = useState<FormItem[]>(mockForms);
  const [team, setTeam] = useState<TeamMember[]>(mockTeamMembers);

  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = nextToastId();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addLink = (newLink: Omit<ShortLink, "id" | "clicks" | "createdAt">) => {
    const link: ShortLink = {
      ...newLink,
      id: `link-${Date.now()}`,
      clicks: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLinks((prev) => [link, ...prev]);
    showToast("Lien court créé avec succès !");
  };

  const deleteLink = (id: string) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
    showToast("Lien supprimé", "info");
  };

  const addQRCode = (newQR: Omit<QRCodeItem, "id" | "scans" | "createdAt">) => {
    const qr: QRCodeItem = {
      ...newQR,
      id: `qr-${Date.now()}`,
      scans: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setQRCodes((prev) => [qr, ...prev]);
    showToast("QR code dynamique généré !");
  };

  const deleteQRCode = (id: string) => {
    setQRCodes((prev) => prev.filter((q) => q.id !== id));
    showToast("QR code supprimé", "info");
  };

  const addFile = (newFile: Omit<SharedFile, "id" | "downloads" | "createdAt">) => {
    const file: SharedFile = {
      ...newFile,
      id: `file-${Date.now()}`,
      downloads: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setFiles((prev) => [file, ...prev]);
    showToast("Fichier partagé avec succès !");
  };

  const deleteFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    showToast("Fichier supprimé", "info");
  };

  const addForm = (newForm: Omit<FormItem, "id" | "responsesCount" | "completionRate" | "createdAt" | "lastResponseAt">) => {
    const form: FormItem = {
      ...newForm,
      id: `form-${Date.now()}`,
      responsesCount: 0,
      completionRate: 100,
      createdAt: new Date().toISOString().split("T")[0],
      lastResponseAt: "À l'instant",
    };
    setForms((prev) => [form, ...prev]);
    showToast("Formulaire créé et publié !");
  };

  const deleteForm = (id: string) => {
    setForms((prev) => prev.filter((f) => f.id !== id));
    showToast("Formulaire supprimé", "info");
  };

  const addTeamMember = (member: Omit<TeamMember, "id" | "lastActive" | "joinedAt">) => {
    const newMember: TeamMember = {
      ...member,
      id: `usr-${Date.now()}`,
      lastActive: "En attente",
      joinedAt: "À l'instant",
    };
    setTeam((prev) => [...prev, newMember]);
    showToast(`Invitation envoyée à ${member.email}`);
  };

  const deleteTeamMember = (id: string) => {
    setTeam((prev) => prev.filter((m) => m.id !== id));
    showToast("Membre retiré de l'équipe", "info");
  };

  return (
    <DashboardContext.Provider
      value={{
        sidebarOpen,
        setSidebarOpen,
        sidebarCollapsed,
        setSidebarCollapsed,
        activeWorkspace,
        setActiveWorkspace,
        currentWorkspace,
        currentWorkspaceId,
        workspaceLogoUrl,
        workspaceBrandColor,
        activeWorkspaceRole,
        activeWorkspacePlan,
        isWorkspaceOwner,
        userWorkspaces,
        isLoadingWorkspace,
        switchWorkspace,
        refreshWorkspace,
        links,
        addLink,
        deleteLink,
        qrCodes,
        addQRCode,
        deleteQRCode,
        files,
        addFile,
        deleteFile,
        forms,
        addForm,
        deleteForm,
        team,
        addTeamMember,
        deleteTeamMember,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
