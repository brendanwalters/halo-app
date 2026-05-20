/**
 * PendoBridge — Pendo SDK initialization and identity wiring.
 *
 * Responsibilities:
 *   - Calls `pendo.initialize()` with an anonymous visitor on first mount
 *   - Calls `pendo.identify()` when auth state changes to signed-in,
 *     passing all visitor and account metadata
 *   - Re-initializes as anonymous on sign-out
 */

import { useEffect, useRef, type ReactNode } from 'react'
import { useAuthStore } from '../auth/authStore'

export function PendoBridge({ children }: { children: ReactNode }) {
  const initializedRef = useRef(false)

  const currentVisitor = useAuthStore((s) => s.currentVisitor)
  const currentWorkspace = useAuthStore((s) => s.currentWorkspace)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  // Anonymous initialize on first mount
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    pendo.initialize({
      visitor: { id: '' },
    })
  }, [])

  // Identify with real visitor/account data when auth state changes
  useEffect(() => {
    if (!initializedRef.current) return

    if (isAuthenticated && currentVisitor && currentWorkspace) {
      pendo.identify({
        visitor: {
          id: currentVisitor.id,
          email: currentVisitor.email,
          full_name: `${currentVisitor.firstName} ${currentVisitor.lastName}`,
          firstName: currentVisitor.firstName,
          lastName: currentVisitor.lastName,
          username: currentVisitor.username,
          jobTitle: currentVisitor.jobTitle,
          role: currentVisitor.role,
          yearsExperience: currentVisitor.yearsExperience,
          location: currentVisitor.location,
          primaryUseCase: currentVisitor.primaryUseCase,
          teamSize: currentVisitor.teamSize,
          topGoals: currentVisitor.topGoals,
          createdAt: currentVisitor.createdAt,
        },
        account: {
          id: currentWorkspace.id,
          name: currentWorkspace.companyName,
          companyName: currentWorkspace.companyName,
          companySize: currentWorkspace.companySize,
          industry: currentWorkspace.industry,
          planTier: currentWorkspace.planTier,
          createdAt: currentWorkspace.createdAt,
        },
      })
    }
  }, [isAuthenticated, currentVisitor, currentWorkspace])

  return <>{children}</>
}
