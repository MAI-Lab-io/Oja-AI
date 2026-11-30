import { FormEvent, useEffect, useState } from 'react'
import { BadgeCheck, MessageSquare, Reply, Send, Trash2 } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { apiRequest } from '../lib/api'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Textarea } from './ui/textarea'

type Post = {
  id: number
  author: string
  author_is_staff: boolean
  content: string
  is_removed: boolean
  created_at: string
  replies: ReplyPost[]
}
type ReplyPost = Omit<Post, 'replies'>

function AuthorLabel({ author, isStaff }: { author: string; isStaff: boolean }) {
  return <span className="inline-flex flex-wrap items-center gap-2">
    <strong className="text-sm text-gray-900">{isStaff ? 'ỌJÀ AI Team' : author}</strong>
    {isStaff && <span className="inline-flex items-center rounded-full bg-green-100 p-1 text-green-700" title="Verified ỌJÀ AI team" aria-label="Verified ỌJÀ AI team"><BadgeCheck className="h-4 w-4" aria-hidden="true" /></span>}
  </span>
}

export function RepositoryDiscussion({ repositoryId }: { repositoryId: string }) {
  const { user } = useAuth()
  const canPost = !!user && (user.email_verified || user.is_staff)
  const [posts, setPosts] = useState<Post[]>([])
  const [topic, setTopic] = useState('')
  const [reply, setReply] = useState('')
  const [replyTo, setReplyTo] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [removing, setRemoving] = useState<number | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    apiRequest(`/api/v1/repositories/${repositoryId}/discussion/`)
      .then(data => { if (active) setPosts(data.results || []) })
      .catch(err => { if (active) setError(err.message || 'Could not load this discussion.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [repositoryId])

  const publish = async (message: string, parentId?: number) => {
    if (!message.trim() || submitting) return
    setSubmitting(true)
    setError('')
    try {
      const created = await apiRequest(`/api/v1/repositories/${repositoryId}/discussion/`, {
        method: 'POST',
        body: JSON.stringify({ content: message.trim(), ...(parentId ? { parent: parentId } : {}) }),
      })
      if (parentId) {
        setPosts(current => current.map(post => post.id === parentId ? { ...post, replies: [...post.replies, created] } : post))
        setReply('')
        setReplyTo(null)
      } else {
        setPosts(current => [{ ...created, replies: [] }, ...current])
        setTopic('')
      }
    } catch (err: any) {
      setError(err.message || 'Could not post your message.')
    } finally {
      setSubmitting(false)
    }
  }

  const submitTopic = (event: FormEvent) => {
    event.preventDefault()
    void publish(topic)
  }
  const submitReply = (event: FormEvent, postId: number) => {
    event.preventDefault()
    void publish(reply, postId)
  }

  const removePost = async (postId: number, parentId?: number) => {
    if (removing !== null) return
    setRemoving(postId)
    setError('')
    try {
      await apiRequest(`/api/v1/repositories/${repositoryId}/discussion/${postId}/`, { method: 'DELETE' })
      const removedContent = 'This comment was removed by the ỌJÀ AI team.'
      setPosts(current => current.map(post => parentId === undefined
        ? post.id === postId ? { ...post, is_removed: true, content: removedContent } : post
        : post.id === parentId ? { ...post, replies: post.replies.map(item => item.id === postId ? { ...item, is_removed: true, content: removedContent } : item) } : post))
      if (replyTo === postId) setReplyTo(null)
    } catch (err: any) {
      setError(err.message || 'Could not remove this comment.')
    } finally {
      setRemoving(null)
    }
  }

  return <section className="repository-discussion" aria-label="Repository discussion">
    <Card className="repository-discussion-card gap-0 overflow-hidden">
      <CardHeader className="repository-discussion-header border-b border-gray-100">
        <CardTitle className="flex items-center gap-3 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
          <span className="shrink-0 rounded-xl bg-indigo-100 p-3 text-indigo-700"><MessageSquare className="h-6 w-6" aria-hidden="true" /></span>
          Discussion
        </CardTitle>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">Ask questions, share insights, and discuss this resource with its contributors and the ỌJÀ AI team.</p>
      </CardHeader>
      <CardContent className="repository-discussion-content">
        {canPost ? <form onSubmit={submitTopic} className="repository-discussion-compose rounded-lg bg-gray-50">
          <label htmlFor="repository-discussion-message" className="text-sm font-semibold">Start a discussion</label>
          <Textarea id="repository-discussion-message" value={topic} onChange={event => setTopic(event.target.value)} maxLength={5000} placeholder="Ask a question or start a conversation about this model or dataset…" required />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-gray-500">{topic.length}/5000 characters</span>
            <Button type="submit" disabled={!topic.trim() || submitting}><Send className="h-4 w-4" aria-hidden="true" />{submitting ? 'Posting…' : 'Start discussion'}</Button>
          </div>
        </form> : <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600">{user ? 'Verify your email using the link sent to your inbox to start or reply to discussions.' : <><a className="font-medium text-indigo-700 underline" href="/auth/login">Sign in</a> with a verified account to start or reply to discussions.</>}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <div className="repository-discussion-posts" aria-live="polite">
          {loading ? <p role="status" className="text-sm text-gray-600">Loading discussion…</p> : posts.length === 0 ? <p className="repository-discussion-empty rounded-lg border border-dashed border-gray-300 text-center text-sm text-gray-600">No discussions yet. Ask the first question.</p> : posts.map(post => <article key={post.id} className="repository-discussion-post rounded-lg border border-gray-200">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><AuthorLabel author={post.author} isStaff={post.author_is_staff} /><div className="flex items-center gap-3"><time className="text-xs text-gray-500" dateTime={post.created_at}>{new Date(post.created_at).toLocaleString()}</time>{user?.is_staff && !post.is_removed && <Button type="button" variant="ghost" size="sm" disabled={removing !== null} onClick={() => void removePost(post.id)} aria-label="Remove comment"><Trash2 className="h-4 w-4" aria-hidden="true" />{removing === post.id ? 'Removing…' : 'Remove'}</Button>}</div></div>
            <p className={`whitespace-pre-wrap break-words text-sm leading-relaxed ${post.is_removed ? 'italic text-gray-500' : 'text-gray-800'}`}>{post.content}</p>
            {canPost && !post.is_removed && <div className="mt-3">
              <Button type="button" variant="ghost" size="sm" onClick={() => { setReplyTo(replyTo === post.id ? null : post.id); setReply('') }}><Reply className="h-4 w-4" aria-hidden="true" />{replyTo === post.id ? 'Cancel reply' : 'Reply'}</Button>
            </div>}
            {!!post.replies?.length && <div className="repository-discussion-replies border-l-2 border-indigo-100">
              {post.replies.map(item => <div key={item.id} className="repository-discussion-reply rounded-md bg-gray-50">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><AuthorLabel author={item.author} isStaff={item.author_is_staff} /><div className="flex items-center gap-3"><time className="text-xs text-gray-500" dateTime={item.created_at}>{new Date(item.created_at).toLocaleString()}</time>{user?.is_staff && !item.is_removed && <Button type="button" variant="ghost" size="sm" disabled={removing !== null} onClick={() => void removePost(item.id, post.id)} aria-label="Remove reply"><Trash2 className="h-4 w-4" aria-hidden="true" />{removing === item.id ? 'Removing…' : 'Remove'}</Button>}</div></div>
                <p className={`whitespace-pre-wrap break-words text-sm leading-relaxed ${item.is_removed ? 'italic text-gray-500' : 'text-gray-800'}`}>{item.content}</p>
              </div>)}
            </div>}
            {replyTo === post.id && <form onSubmit={event => submitReply(event, post.id)} className="repository-discussion-reply-form border-t border-gray-100">
              <label htmlFor={`discussion-reply-${post.id}`} className="text-sm font-medium">Your reply</label>
              <Textarea id={`discussion-reply-${post.id}`} value={reply} onChange={event => setReply(event.target.value)} maxLength={5000} placeholder="Write a helpful response…" required />
              <div className="flex justify-end"><Button type="submit" size="sm" disabled={!reply.trim() || submitting}><Send className="h-4 w-4" aria-hidden="true" />{submitting ? 'Posting…' : 'Post reply'}</Button></div>
            </form>}
          </article>)}
        </div>
      </CardContent>
    </Card>
  </section>
}
