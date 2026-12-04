import React, { useState } from 'react';
import type { BlogPost, Review } from '../types/blog';
import { ArrowLeft, LayoutDashboard, Heart, Star, Send, Mail, User, MessageSquare } from 'lucide-react';
import FadeIn from './FadeIn';
import Footer from './Footer';

interface BlogPostDetailProps {
  post: BlogPost;
  onGoBack: () => void;
  onGoToDashboard: () => void;
  onLike: (id: string) => void;
  onAddReview: (id: string, review: Review) => void;
  onNavClick?: (sectionId: string) => void;
}

export const BlogPostDetail: React.FC<BlogPostDetailProps> = ({
  post,
  onGoBack,
  onGoToDashboard,
  onLike,
  onAddReview,
  onNavClick,
}) => {
  const [hasLiked, setHasLiked] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const handleLike = () => {
    if (!hasLiked) {
      onLike(post.id);
      setHasLiked(true);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewerName.trim() && reviewComment.trim() && reviewRating > 0) {
      const newReview: Review = {
        name: reviewerName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
      onAddReview(post.id, newReview);
      setReviewerName('');
      setReviewComment('');
      setReviewRating(5);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Question about: ${post.title}`);
    const body = encodeURIComponent(
      `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\n\nMessage:\n${contactMsg.trim()}`
    );
    window.location.href = `mailto:mennikiran@gmail.com?subject=${subject}&body=${body}`;
    setContactSubmitted(true);
  };

  const paragraphs = post.content.split('\n\n').filter(Boolean);
  const totalReviews = post.reviews?.length || 0;
  const avgRating = totalReviews
    ? (post.reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen w-full bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-16 sm:pt-[72px] pb-24">
      {/* Top Navigation */}
      <FadeIn delay={0} y={-10} className="w-full flex flex-wrap justify-between items-center gap-4 mb-12 border-b border-[var(--divider)] pb-6">
        <button
          type="button"
          onClick={onGoBack}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full uppercase tracking-wider text-xs sm:text-sm font-medium cursor-pointer min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Articles</span>
        </button>

        <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[var(--text-primary)] select-none">
          <span>kiran&apos;s</span>
          <span className="text-[var(--accent)]">blog Platform</span>
        </h1>

        <button
          type="button"
          onClick={onGoToDashboard}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
        >
          <LayoutDashboard size={14} aria-hidden="true" />
          <span>Dashboard</span>
        </button>
      </FadeIn>

      <article className="w-full">
        {/* Post Meta Headers */}
        <FadeIn delay={0.1} y={20} className="mb-8 select-none">
          <span className="ios-glass-pill text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 rounded-full inline-block">
            {post.category}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mt-4 mb-6 text-[var(--text-primary)]">
            {post.title}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--divider)] py-4 text-xs text-[var(--text-secondary)] font-medium">
            <div className="flex items-center gap-4">
              <span>Published: {post.date}</span>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">•</span>
              <span data-no-scramble="true">{post.views} Views</span>
            </div>

            {/* Sticky Actions Header */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleLike}
                disabled={hasLiked}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition-all cursor-pointer min-h-[40px] ${
                  hasLiked
                    ? 'bg-[#6e122d] border border-[#eebf6d]/40 text-[#f0f0e7] font-bold'
                    : 'ios-glass-pill hover:text-[var(--accent)]'
                }`}
              >
                <Heart size={14} aria-hidden="true" className={hasLiked ? 'fill-current' : ''} />
                <span data-no-scramble="true">{hasLiked ? 'Liked!' : 'Like'} ({post.likes})</span>
              </button>
              {avgRating !== 0 && (
                <div className="ios-glass-pill flex items-center gap-1 text-[var(--palette-gold)] font-bold px-3.5 py-2 rounded-full">
                  <Star size={13} className="fill-current" aria-hidden="true" />
                  <span data-no-scramble="true">{avgRating} ({totalReviews})</span>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Hero Image */}
        <FadeIn delay={0.2} y={30} className="ios-glass-card mb-10 w-full h-[240px] sm:h-[400px] overflow-hidden select-none p-2">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover rounded-[20px] pointer-events-none" />
        </FadeIn>

        {/* Post Content Body */}
        <FadeIn delay={0.3} y={20} className="ios-glass-card p-6 sm:p-10 mb-14 text-[var(--text-primary)] font-normal leading-relaxed text-base sm:text-lg">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="mb-6 last:mb-0 whitespace-pre-line text-left">
              {para}
            </p>
          ))}
        </FadeIn>

        {/* Grid for Reviews & Contact Decks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[var(--divider)] pt-12 mb-10">
          {/* Deck A: Post Contact Form */}
          <FadeIn delay={0.1} y={35} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <Mail size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <span>Discuss Post</span>
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-normal leading-relaxed">
                Have any doubts, questions, or ideas about this specific topic? Send Menni Kiran Kumar a direct query.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="ios-glass-card flex flex-col gap-4 p-6">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-name" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Name
                </label>
                <input
                  id="post-contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-email" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Email
                </label>
                <input
                  id="post-contact-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="post-contact-msg" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Message
                </label>
                <textarea
                  id="post-contact-msg"
                  required
                  rows={3}
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  placeholder={`Question regarding "${post.title.substring(0, 25)}..."`}
                  className="ios-input px-3.5 py-2.5 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="ios-cta w-full py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px]"
              >
                <span data-no-scramble="true">{contactSubmitted ? 'Email Draft Opened' : 'Send Query'}</span>
                {!contactSubmitted && <Send size={12} aria-hidden="true" />}
              </button>
              {contactSubmitted && (
                <p role="status" aria-live="polite" className="text-xs text-[var(--text-secondary)]">
                  Your email app should open with this message ready. Review and send it there.
                </p>
              )}
            </form>
          </FadeIn>

          {/* Deck B: Rating Form */}
          <FadeIn delay={0.2} y={35} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[var(--text-primary)] flex items-center gap-2">
                <MessageSquare size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <span>Write a Review</span>
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-normal leading-relaxed">
                Enjoyed the read? Share your thoughts and rate this post to help improve future content.
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="ios-glass-card flex flex-col gap-4 p-6">
              {/* Star Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">Your Rating</span>
                <div className="flex gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const isActive = hoverRating !== null ? starVal <= hoverRating : starVal <= reviewRating;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        aria-label={`Rate ${starVal} out of 5 stars`}
                        onClick={() => setReviewRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                      >
                        <span className={isActive ? 'text-[var(--palette-gold)]' : 'text-[var(--text-muted)]'}>★</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-name" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Anonymous Reader"
                  className="ios-input px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="review-comment" className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)] font-semibold">
                  Comment
                </label>
                <textarea
                  id="review-comment"
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Loved the layout explanation..."
                  className="ios-input px-3.5 py-2.5 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="ios-cta w-full py-2.5 rounded-full font-semibold text-xs uppercase tracking-widest active:scale-95 transition-all cursor-pointer min-h-[44px]"
              >
                Submit Review
              </button>
            </form>
          </FadeIn>
        </div>

        {/* Existing Reviews List */}
        <FadeIn delay={0.1} y={30} className="border-t border-[var(--divider)] pt-10 select-none">
          <h4 className="text-lg font-bold uppercase tracking-wider text-[var(--text-primary)] mb-6 flex items-center gap-2">
            <span data-no-scramble="true">Reviews ({totalReviews})</span>
          </h4>

          {totalReviews > 0 ? (
            <div className="flex flex-col gap-4">
              {post.reviews.map((rev, index) => (
                <div
                  key={index}
                  className="ios-glass-card p-5 flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-xs font-bold text-[var(--accent)]">
                        <User size={14} aria-hidden="true" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-semibold text-[var(--text-primary)]">{rev.name}</span>
                        <span className="text-[10px] text-[var(--text-muted)] font-normal">{rev.date}</span>
                      </div>
                    </div>
                    {/* Stars Display */}
                    <div className="flex text-sm" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <span key={starIdx} className={starIdx < rev.rating ? 'text-[var(--palette-gold)]' : 'text-[var(--text-muted)] opacity-30'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] font-normal leading-relaxed text-left pl-10">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="ios-glass-card text-center py-12">
              <p className="text-[var(--text-muted)] text-sm font-normal uppercase tracking-wider">
                No reviews yet. Be the first to share your thoughts!
              </p>
            </div>
          )}
        </FadeIn>

        {/* Shared Footer Section */}
        <Footer onNavClick={onNavClick} />
      </article>
    </div>
  );
};

export default BlogPostDetail;
