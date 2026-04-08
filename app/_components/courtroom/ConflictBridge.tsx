'use client'

import { useEffect, useRef } from 'react'
import { useGroupsStore } from '@/app/_components/groups'
import { bookingsOverlap } from '@/app/_lib/groups/conflicts'
import { useCourtroomStore } from './CourtroomStore'

/**
 * Watches GroupsStore for newly-introduced conflicting booking clusters
 * and files a corresponding Courtroom case for each new cluster.
 */
export function ConflictBridge() {
  const { groups } = useGroupsStore()
  const { fileCaseFromConflict } = useCourtroomStore()
  const seenClusters = useRef<Set<string>>(new Set())
  const initialized = useRef(false)

  useEffect(() => {
    const isInitial = !initialized.current
    initialized.current = true
    for (const g of groups) {
      // Build clusters of mutually overlapping bookings within this group.
      const visited = new Set<string>()
      for (const b of g.bookings) {
        if (visited.has(b.id)) continue
        const cluster = g.bookings.filter((o) => o.id === b.id || bookingsOverlap(b, o))
        if (cluster.length < 2) continue
        for (const c of cluster) visited.add(c.id)
        const key = g.id + ':' + cluster.map((c) => c.id).sort().join(',')
        if (seenClusters.current.has(key)) continue
        seenClusters.current.add(key)
        if (isInitial) continue // sample-data seed already covers existing clusters
        fileCaseFromConflict(g, cluster)
      }
    }
  }, [groups, fileCaseFromConflict])

  return null
}
