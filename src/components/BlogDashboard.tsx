import React, { useState } from 'react';
import type { BlogPost } from '../types/blog';
import type { SanityUser } from '../sanityClient';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  HelpCircle,
  Star,
  Heart,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import FadeIn from './FadeIn';
import Footer from './Footer';

export interface DashboardAuthSession {
  user: SanityUser;
  token: string;
}

interface BlogDashboardProps {
  posts: BlogPost[];
  authSession: DashboardAuthSession | null;
  authBusy?: boolean;
  authError?: string | null;
  cmsNotice?: string | null;
  onSignIn: (token: string) => Promise<void>;
  onSignOut: () => void;
  onGoBack: () => void;
  onCreatePost: (post: Omit<BlogPost, 'id' | 'views' | 'likes' | 'reviews' | 'date'>) => void;
  onUpdatePost: (post: BlogPost) => void;
  onDeletePost: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onNavClick?: (sectionId: string) => void;
}

export const BlogDashboard: React.FC<BlogDashboardProps> = ({
  posts,
  authSession,
  authBusy = false,
  authError = null,
  cmsNotice = null,
  onSignIn,
  onSignOut,
  onGoBack,
  onCreatePost,
  onUpdatePost,
  onDeletePost,
  onToggleStatus,
  onNavClick,
}) => {
  const [tokenInput, setTokenInput] = useState('');
  const [showToken, setShowToken] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [readTime, setReadTime] = useState('');
  const [image, setImage] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('draft');

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSignIn(tokenInput);
  };

  // Authentication Gate: block dashboard data & CMS writes until signed in with Sanity auth
  if (!authSession) {
    return (
      <div className="min-h-screen w-full bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-16 sm:pt-[72px] pb-20 flex flex-col justify-between">
        <div className="w-full">
          <FadeIn delay={0} y={-10} className="w-full flex flex-wrap justify-between items-center gap-4 mb-12 border-b border-[var(--divider)] pb-6 select-none">
            <button
              type="button"
              onClick={onGoBack}
              className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full uppercase tracking-wider text-xs sm:text-sm font-medium cursor-pointer min-h-[44px]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Blog Feed</span>
            </button>

            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[var(--text-primary)]">
              <span>Blog</span>
              <span className="text-[var(--accent)]">.Dashboard</span>
            </h1>

            <div className="w-[100px] sm:w-[140px]" />
          </FadeIn>

          <FadeIn delay={0.1} y={24} className="max-w-lg mx-auto my-8">
            <div className="ios-glass-card p-6 sm:p-10 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Lock size={22} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-wider text-[var(--text-primary)]">
                    Admin Sign In
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Sanity Studio authentication required before live CMS writes.
                  </p>
                </div>
              </div>

              <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="sanity-admin-token"
                    className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-semibold"
                  >
                    Sanity Editor / Write Token
                  </label>
                  <div className="relative">
                    <input
                      id="sanity-admin-token"
                      type={showToken ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={tokenInput}
                      onChange={(e) => setTokenInput(e.target.value)}
                      placeholder="Paste your Sanity API token..."
                      className="ios-input w-full pl-4 pr-12 py-3 text-sm"
                    />
                    <button
                      type="button"
                      aria-pressed={showToken}
                      aria-label={showToken ? 'Hide password or token' : 'Show password or token'}
                      onClick={() => setShowToken((prev) => !prev)}
                      className="absolute inset-y-0 right-1.5 my-auto h-9 w-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      {showToken ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                    </button>
                  </div>
                </div>

                {authError && (
                  <p
                    role="alert"
                    aria-live="polite"
                    data-no-scramble="true"
                    className="text-xs font-medium text-[#6e122d] bg-[#f0f0e7]/90 border border-[#6e122d]/30 rounded-xl px-3.5 py-2.5"
                  >
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="ios-cta w-full rounded-full py-3 font-semibold text-xs uppercase tracking-widest cursor-pointer min-h-[44px] disabled:opacity-60"
                >
                  <span data-no-scramble="true">
                    {authBusy ? 'Verifying Sanity Session...' : 'Unlock Dashboard'}
                  </span>
                </button>
              </form>

              <div className="border-t border-[var(--divider)] pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span>Tokens are verified directly via Sanity API.</span>
                <a
                  href="https://www.sanity.io/manage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Sanity Manage</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        <Footer onNavClick={onNavClick} />
      </div>
    );
  }

  // Open form for Create
  const handleOpenCreate = () => {
    setTitle('');
    setCategory('');
    setReadTime('');
    setImage('');
    setContent('');
    setStatus('draft');
    setEditingPost(null);
    setShowForm(true);
  };

  // Open form for Edit
  const handleOpenEdit = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setCategory(post.category);
    setReadTime(post.readTime);
    setImage(post.image);
    setContent(post.content);
    setStatus(post.status);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category || !readTime || !image || !content) return;

    if (editingPost) {
      const updated: BlogPost = {
        ...editingPost,
        title,
        category,
        readTime,
        image,
        content,
        status,
      };
      onUpdatePost(updated);
    } else {
      onCreatePost({
        title,
        category,
        readTime,
        image,
        content,
        status,
      });
    }

    setShowForm(false);
  };

  const getAverageRating = (post: BlogPost) => {
    if (!post.reviews || post.reviews.length === 0) return 0;
    return post.reviews.reduce((acc, r) => acc + r.rating, 0) / post.reviews.length;
  };

  const totalViews = posts.reduce((acc, p) => acc + p.views, 0);
  const totalLikes = posts.reduce((acc, p) => acc + p.likes, 0);
  const totalReviews = posts.reduce((acc, p) => acc + (p.reviews?.length || 0), 0);

  const allRatings = posts.flatMap((p) => p.reviews || []).map((r) => r.rating);
  const averageRating = allRatings.length
    ? (allRatings.reduce((acc, r) => acc + r, 0) / allRatings.length).toFixed(1)
    : '0';

  const maxViews = Math.max(...posts.map((p) => p.views), 1);

  return (
    <div className="min-h-screen w-full bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-16 sm:pt-[72px] pb-20">
      {/* Dashboard Top Header */}
      <FadeIn delay={0} y={-10} className="w-full flex flex-wrap justify-between items-center gap-4 mb-10 border-b border-[var(--divider)] pb-6 select-none">
        <button
          type="button"
          onClick={onGoBack}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full uppercase tracking-wider text-xs sm:text-sm font-medium cursor-pointer min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Blog Feed</span>
        </button>

        <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[var(--text-primary)]">
          <span>Blog</span>
          <span className="text-[var(--accent)]">.Dashboard</span>
        </h1>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="ios-glass-pill px-3.5 py-2 rounded-full text-xs font-medium">
            {authSession.user.name || authSession.user.email || 'Verified Editor'}
          </span>
          <button
            type="button"
            onClick={onSignOut}
            className="ios-glass-pill flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold cursor-pointer min-h-[44px]"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="ios-cta flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
          >
            <Plus size={14} aria-hidden="true" />
            <span>New Article</span>
          </button>
        </div>
      </FadeIn>

      <div className="w-full">
        {cmsNotice && (
          <div
            role="status"
            aria-live="polite"
            data-no-scramble="true"
            className="ios-glass-card px-5 py-3 mb-6 text-xs font-medium text-[var(--text-primary)]"
          >
            {cmsNotice}
          </div>
        )}

        {/* Form Modal overlay */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
            <FadeIn delay={0} y={20} className="ios-glass-card p-6 sm:p-8 w-full max-w-xl my-8">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-[var(--text-primary)] mb-6 select-none">
                {editingPost ? 'Edit Article' : 'Create New Article'}
              </h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dash-title" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                    Title
                  </label>
                  <input
                    id="dash-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g., Getting Started with React"
                    className="ios-input px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="dash-category" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                      Category
                    </label>
                    <input
                      id="dash-category"
                      type="text"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="React, AI, Web..."
                      className="ios-input px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="dash-readtime" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                      Read Time
                    </label>
                    <input
                      id="dash-readtime"
                      type="text"
                      required
                      value={readTime}
                      onChange={(e) => setReadTime(e.target.value)}
                      placeholder="5 min read"
                      className="ios-input px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dash-image" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                    Cover Image URL
                  </label>
                  <input
                    id="dash-image"
                    type="text"
                    required
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="ios-input px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dash-content" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                    Content
                  </label>
                  <textarea
                    id="dash-content"
                    required
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your article content here..."
                    className="ios-input px-4 py-2.5 text-sm resize-none"
                  />
                </div>

                <div className="flex items-center gap-6 py-2 select-none">
                  <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                    Publish Status
                  </span>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={status === 'draft'}
                        onChange={() => setStatus('draft')}
                        className="accent-[var(--accent)]"
                      />
                      <span>Draft</span>
                    </label>
                    <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={status === 'published'}
                        onChange={() => setStatus('published')}
                        className="accent-[var(--accent)]"
                      />
                      <span>Published</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 mt-4 select-none">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="ios-glass-pill flex-1 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="ios-cta flex-1 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
                  >
                    {editingPost ? 'Save Changes' : 'Create Article'}
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        )}

        {/* 2. Overall Stats Row */}
        <FadeIn delay={0.1} y={30} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 select-none">
          <div className="ios-glass-card p-5 flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-1">Total Views</span>
            <div className="flex items-center gap-2 mt-auto">
              <Eye size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">{totalViews}</span>
            </div>
          </div>

          <div className="ios-glass-card p-5 flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-1">Total Likes</span>
            <div className="flex items-center gap-2 mt-auto">
              <Heart size={18} className="text-rose-500" aria-hidden="true" />
              <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">{totalLikes}</span>
            </div>
          </div>

          <div className="ios-glass-card p-5 flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-1">Avg Rating</span>
            <div className="flex items-center gap-2 mt-auto">
              <Star size={18} className="text-[var(--palette-gold)] fill-[var(--palette-gold)]" aria-hidden="true" />
              <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">{averageRating} ★</span>
            </div>
          </div>

          <div className="ios-glass-card p-5 flex flex-col text-left">
            <span className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-1">Total Reviews</span>
            <div className="flex items-center gap-2 mt-auto">
              <Star size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <span className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">{totalReviews}</span>
            </div>
          </div>
        </FadeIn>

        {/* 3. Analytics Chart Deck */}
        <FadeIn delay={0.2} y={30} className="ios-glass-card p-6 sm:p-8 mb-8 select-none">
          <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-[var(--text-primary)] mb-6 text-left">
            Article Performance (Views)
          </h3>
          <div className="flex flex-col gap-4">
            {posts.map((post) => {
              const widthPct = (post.views / maxViews) * 100;
              return (
                <div key={post.id} className="flex flex-col gap-1 text-left">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-[var(--text-primary)] truncate max-w-md">{post.title}</span>
                    <span className="font-medium text-[var(--text-secondary)]">{post.views} Views</span>
                  </div>
                  <div className="w-full h-3 bg-[var(--accent-soft)] rounded-full overflow-hidden">
                    <div
                      style={{
                        width: `${widthPct}%`,
                        background: 'linear-gradient(90deg, var(--palette-burgundy) 0%, var(--palette-gold) 100%)',
                      }}
                      className="h-full rounded-full transition-all duration-1000"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* 4. Blog Manager Table/List */}
        <FadeIn delay={0.25} y={30} className="ios-glass-card overflow-hidden">
          <div className="p-6 border-b border-[var(--divider)] flex justify-between items-center select-none">
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Manage Articles
            </h3>
            <span className="text-xs text-[var(--text-muted)] font-medium">{posts.length} Total</span>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--divider)] text-[var(--text-muted)] text-[10px] uppercase tracking-widest select-none">
                  <th className="py-4 px-6 font-semibold">Title</th>
                  <th className="py-4 px-6 font-semibold text-center">Status</th>
                  <th className="py-4 px-6 font-semibold text-center">Views</th>
                  <th className="py-4 px-6 font-semibold text-center">Likes</th>
                  <th className="py-4 px-6 font-semibold text-center">Rating</th>
                  <th className="py-4 px-6 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => {
                  const ratingAvg = getAverageRating(post);
                  return (
                    <tr
                      key={post.id}
                      className="border-b border-[var(--divider)] hover:bg-[var(--accent-soft)] transition-colors text-sm"
                    >
                      <td className="py-4 px-6 font-medium text-[var(--text-primary)] text-left max-w-xs truncate">
                        {post.title}
                      </td>

                      <td className="py-4 px-6 text-center select-none">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(post.id)}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer ${
                            post.status === 'published'
                              ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/35'
                              : 'bg-[var(--palette-gold)]/20 text-[var(--accent)] border border-[var(--palette-gold)]/40'
                          }`}
                        >
                          {post.status === 'published' ? (
                            <>
                              <CheckCircle size={10} aria-hidden="true" />
                              <span>Live</span>
                            </>
                          ) : (
                            <>
                              <HelpCircle size={10} aria-hidden="true" />
                              <span>Draft</span>
                            </>
                          )}
                        </button>
                      </td>

                      <td className="py-4 px-6 text-center font-medium text-[var(--text-secondary)]">
                        {post.views}
                      </td>

                      <td className="py-4 px-6 text-center font-medium text-[var(--text-secondary)]">
                        {post.likes}
                      </td>

                      <td className="py-4 px-6 text-center select-none">
                        {ratingAvg > 0 ? (
                          <div className="inline-flex items-center gap-1 text-[var(--palette-gold)] font-semibold text-xs">
                            <span>{ratingAvg.toFixed(1)}</span>
                            <span>★</span>
                          </div>
                        ) : (
                          <span className="text-[var(--text-muted)]">—</span>
                        )}
                      </td>

                      <td className="py-4 px-6 text-center select-none">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(post)}
                            className="ios-glass-pill p-2 rounded-xl hover:text-[var(--accent)] cursor-pointer"
                            aria-label={`Edit ${post.title}`}
                          >
                            <Edit size={14} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeletePost(post.id)}
                            className="p-2 border border-rose-500/35 rounded-xl text-rose-500 hover:bg-rose-500/15 transition-colors cursor-pointer"
                            aria-label={`Delete ${post.title}`}
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* Shared Footer Section */}
        <Footer onNavClick={onNavClick} />
      </div>
    </div>
  );
};

export default BlogDashboard;
