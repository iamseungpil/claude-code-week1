"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Plus,
  Trash2,
  Download,
  LogOut,
  Code2,
  Eye,
} from "lucide-react";
import { useFileSystem } from "@/lib/contexts/file-system-context";
import { createProject } from "@/actions/create-project";
import { signOut } from "@/actions";
import JSZip from "jszip";

interface CommandPaletteProps {
  user?: {
    id: string;
    email: string;
  } | null;
  onViewChange?: (view: "preview" | "code") => void;
  onClearAllConfirm?: () => void;
}

export function CommandPalette({ user, onViewChange, onClearAllConfirm }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { reset, getAllFiles } = useFileSystem();

  // Handle Cmd/Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNewDesign = useCallback(async () => {
    const project = await createProject({
      name: `Design #${~~(Math.random() * 100000)}`,
      messages: [],
      data: {},
    });
    router.push(`/${project.id}`);
    setOpen(false);
  }, [router]);

  const handleClearAll = useCallback(() => {
    if (onClearAllConfirm) {
      onClearAllConfirm();
    } else {
      reset();
    }
    setOpen(false);
  }, [reset, onClearAllConfirm]);

  const handleDownloadZip = useCallback(async () => {
    const files = getAllFiles();
    if (files.size === 0) {
      setOpen(false);
      return;
    }

    const zip = new JSZip();

    files.forEach((content, path) => {
      const zipPath = path.startsWith("/") ? path.slice(1) : path;
      zip.file(zipPath, content);
    });

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project.zip";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setOpen(false);
  }, [getAllFiles]);

  const handleSignOut = useCallback(async () => {
    await signOut();
    setOpen(false);
  }, []);

  const handleViewChange = useCallback((view: "preview" | "code") => {
    if (onViewChange) {
      onViewChange(view);
    }
    setOpen(false);
  }, [onViewChange]);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="File Actions">
          <CommandItem onSelect={handleNewDesign}>
            <Plus className="mr-2 h-4 w-4" />
            <span>New Design</span>
          </CommandItem>
          <CommandItem onSelect={handleDownloadZip}>
            <Download className="mr-2 h-4 w-4" />
            <span>Download as ZIP</span>
          </CommandItem>
          <CommandItem onSelect={handleClearAll}>
            <Trash2 className="mr-2 h-4 w-4" />
            <span>Clear All Files</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="View">
          <CommandItem onSelect={() => handleViewChange("preview")}>
            <Eye className="mr-2 h-4 w-4" />
            <span>Switch to Preview</span>
          </CommandItem>
          <CommandItem onSelect={() => handleViewChange("code")}>
            <Code2 className="mr-2 h-4 w-4" />
            <span>Switch to Code</span>
          </CommandItem>
        </CommandGroup>

        {user && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Account">
              <CommandItem onSelect={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sign Out</span>
              </CommandItem>
            </CommandGroup>
          </>
        )}
      </CommandList>
    </CommandDialog>
  );
}
