"use client"

import { create } from "zustand"
import type { Project } from "@/types/project"

interface ProjectOverlayStore {
  selectedProject: Project | null
  openProject: (project: Project) => void
  closeProject: () => void
}

export const useProjectOverlay = create<ProjectOverlayStore>((set) => ({
  selectedProject: null,
  openProject: (project) => set({ selectedProject: project }),
  closeProject: () => set({ selectedProject: null }),
}))
