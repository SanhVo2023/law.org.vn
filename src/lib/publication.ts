import type { Access } from 'payload'

// Editorial approval and Payload publication are separate gates. Neither a
// review copy nor a newer saved draft belongs in a public response.
export const publishedArticleOrStaff: Access = ({ req: { user } }) => {
  if (user) return true
  return {
    status: { equals: 'published' },
    _status: { equals: 'published' },
  }
}

// Blog posts use the editorial status field without Payload draft versions.
export const publishedBlogOrStaff: Access = ({ req: { user } }) => {
  if (user) return true
  return { status: { equals: 'published' } }
}
