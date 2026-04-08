/** Role of a member within a group */
export type MemberRole = 'admin' | 'member'

/** Invitation status of a membership */
export type MemberStatus = 'pending' | 'accepted' | 'declined'

/** Tailwind color name used as group accent */
export type GroupColor =
  | 'rose'
  | 'sky'
  | 'emerald'
  | 'amber'
  | 'violet'
  | 'indigo'
  | 'teal'
  | 'orange'

export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string | null
}

export interface Member {
  id: string
  userId: string
  name: string
  email: string
  role: MemberRole
  status: MemberStatus
  avatarUrl: string | null
}

export interface Booking {
  id: string
  userId: string
  userName: string
  date: string
  startTime: string
  endTime: string
  reason: string
  hasConflict: boolean
}

export interface Group {
  id: string
  name: string
  emoji: string
  imageUrl: string | null
  color: GroupColor
  hasActiveConflict: boolean
  memberCount: number
  members: Member[]
  bookings: Booking[]
}

export interface NewBookingData {
  date: string
  startTime: string
  endTime: string
  reason: string
}

export interface NewGroupData {
  name: string
  emoji: string
  imageUrl: string | null
  color: GroupColor
}

export interface GroupsListProps {
  groups: Group[]
  currentUser: User
  onSelectGroup?: (groupId: string) => void
  onCreateGroup?: () => void
}

export interface GroupDetailProps {
  group: Group
  currentUser: User
  onBack?: () => void
  onCreateBooking?: () => void
  onOpenSettings?: () => void
  onSelectBooking?: (bookingId: string) => void
}

export interface CreateBookingProps {
  groupId: string
  isOpen: boolean
  onClose?: () => void
  onSubmit?: (data: NewBookingData) => void
}

export interface CreateGroupWizardProps {
  isOpen: boolean
  inviteLink?: string
  onClose?: () => void
  onSubmit?: (data: NewGroupData) => void
  onCopyInviteLink?: () => void
}

export interface GroupSettingsProps {
  group: Group
  currentUser: User
  onBack?: () => void
  inviteLink?: string
  onCopyInviteLink?: () => void
  onRemoveMember?: (memberId: string) => void
  onUpdateName?: (name: string) => void
  onUpdateColor?: (color: GroupColor) => void
  onUpdateEmoji?: (emoji: string) => void
  onUpdateImage?: (file: File) => void
  onRemoveImage?: () => void
  onLeaveGroup?: () => void
  onDeleteGroup?: () => void
}
