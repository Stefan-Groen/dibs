/** Role of a member within a group */
export type MemberRole = 'admin' | 'member'

/** Invitation status of a membership */
export type MemberStatus = 'pending' | 'accepted' | 'declined'

/** Tailwind color name used as group accent */
export type GroupColor = 'rose' | 'sky' | 'emerald' | 'amber' | 'violet' | 'indigo' | 'teal' | 'orange'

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

/** Props for the Groups List view (home screen) */
export interface GroupsListProps {
  groups: Group[]
  currentUser: User
  /** Called when the user taps on a group card */
  onSelectGroup?: (groupId: string) => void
  /** Called when the user taps the create group button */
  onCreateGroup?: () => void
}

/** Props for the Group Detail view */
export interface GroupDetailProps {
  group: Group
  currentUser: User
  /** Called when the user taps the back button */
  onBack?: () => void
  /** Called when the user taps the create booking button */
  onCreateBooking?: () => void
  /** Called when the user taps the settings icon */
  onOpenSettings?: () => void
  /** Called when the user taps a booking card */
  onSelectBooking?: (bookingId: string) => void
}

/** Data for creating a new booking */
export interface NewBookingData {
  date: string
  startTime: string
  endTime: string
  reason: string
}

/** Props for the Create Booking bottom sheet / modal */
export interface CreateBookingProps {
  groupId: string
  isOpen: boolean
  /** Called when the sheet/modal is dismissed */
  onClose?: () => void
  /** Called when the user submits the booking form */
  onSubmit?: (data: NewBookingData) => void
}

/** Data for each step of the create group wizard */
export interface NewGroupData {
  name: string
  emoji: string
  imageUrl: string | null
  color: GroupColor
}

/** Props for the Create Group wizard */
export interface CreateGroupWizardProps {
  isOpen: boolean
  /** The invite link for the group being created (shown on the last step) */
  inviteLink?: string
  /** Called when the wizard is dismissed */
  onClose?: () => void
  /** Called when the user completes the wizard */
  onSubmit?: (data: NewGroupData) => void
  /** Called when the user copies the invite link */
  onCopyInviteLink?: () => void
}

/** Props for the Group Settings view */
export interface GroupSettingsProps {
  group: Group
  currentUser: User
  /** Called when the user taps back */
  onBack?: () => void
  /** The shareable invite link for this group */
  inviteLink?: string
  /** Called when the user copies the invite link */
  onCopyInviteLink?: () => void
  /** Called when a member is removed */
  onRemoveMember?: (memberId: string) => void
  /** Called when the group name is changed */
  onUpdateName?: (name: string) => void
  /** Called when the group color is changed */
  onUpdateColor?: (color: GroupColor) => void
  /** Called when the group emoji is changed */
  onUpdateEmoji?: (emoji: string) => void
  /** Called when the user uploads a custom image */
  onUpdateImage?: (file: File) => void
  /** Called when the user removes the custom image (reverts to emoji) */
  onRemoveImage?: () => void
  /** Called when the user leaves the group */
  onLeaveGroup?: () => void
  /** Called when the admin deletes the group */
  onDeleteGroup?: () => void
}
