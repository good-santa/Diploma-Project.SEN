import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = async ({ req }) => {
  if (!req.user) return false
  if (req.user.role === 'admin') return true
  const fresh = await req.payload.findByID({ collection: 'users', id: req.user.id })
  return fresh?.role === 'admin'
}

/** Boolean-only version for field-level access (FieldAccess doesn't support Where) */
export const isAdminField: FieldAccess = async ({ req }) => {
  if (!req.user) return false
  if (req.user.role === 'admin') return true
  const fresh = await req.payload.findByID({ collection: 'users', id: req.user.id })
  return fresh?.role === 'admin'
}

export const isAdminOrSelf: Access = async ({ req }) => {
  if (!req.user) return false
  if (req.user.role === 'admin') return true
  const fresh = await req.payload.findByID({ collection: 'users', id: req.user.id })
  if (fresh?.role === 'admin') return true
  return { id: { equals: req.user.id } }
}

/**
 * Owner-or-admin access for collections that have a relationship field
 * pointing back to the owning user (default field name: `user`).
 * Admin sees / can modify any row; regular users are scoped to their own.
 */
export function isAdminOrOwner(ownerField: string = 'user'): Access {
  return async ({ req }) => {
    if (!req.user) return false
    if (req.user.role === 'admin') return true
    const fresh = await req.payload.findByID({ collection: 'users', id: req.user.id })
    if (fresh?.role === 'admin') return true
    return { [ownerField]: { equals: req.user.id } }
  }
}

/** Admin-only writer + public reader. Use for catalog-style collections. */
export const adminOnlyWrite: Access = isAdmin
