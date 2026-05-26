import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrOwner } from '@/lib/access'

export const Favorites: CollectionConfig = {
  slug: 'favorites',
  access: {
    read: isAdminOrOwner(),
    create: ({ req: { user } }) => !!user,
    update: isAdmin,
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
      name: 'game',
      type: 'relationship',
      relationTo: 'games',
      required: true,
    },
  ],
  indexes: [
    { fields: ['user', 'game'], unique: true },
  ],
}
