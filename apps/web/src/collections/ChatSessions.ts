import type { CollectionConfig } from 'payload'
import { isAdminOrOwner } from '@/lib/access'

export const ChatSessions: CollectionConfig = {
  slug: 'chat-sessions',
  access: {
    read: isAdminOrOwner(),
    create: ({ req: { user } }) => !!user,
    update: isAdminOrOwner(),
    delete: isAdminOrOwner(),
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
    },
    {
      name: 'title',
      type: 'text',
      defaultValue: 'New Chat',
    },
    {
      name: 'messages',
      type: 'json',
      defaultValue: [],
    },
  ],
}
