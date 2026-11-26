import React, { useState } from 'react';
import type { BlogPost } from '../types/blog';
import { Search, Heart, MessageSquare, ArrowLeft, LayoutDashboard, Star } from 'lucide-react';
import FadeIn from './FadeIn';
import Footer from './Footer';

interface BlogHomeProps {
  posts: BlogPost[];
  onPostSelect: (id: string) => void;
  onGoBack: () => void;
  onGoToDashboard: () => void;
  onNavClick?: (sectionId: string) => void;
}

export const BlogHome: React.FC<BlogHomeProps> = ({
  posts,
  onPostSelect,
  onGoBack,
  onGoToDashboard,
  onNavClick,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const publishedPosts = posts.filter((post) => post.status === 'published');
  const categories = ['All', ...Array.from(new Set(publishedPosts.map((p) => p.category)))];

  const filteredPosts = publishedPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getAverageRating = (post: BlogPost) => {
    if (!post.reviews || post.reviews.length === 0) return 0;
    const sum = post.reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / post.reviews.length).toFixed(1);
  };

  return (
    <div className="min-h-screen w-full bg-transparent text-[var(--text-primary)] px-[clamp(14px,2vw,28px)] pt-16 sm:pt-[72px] pb-20">
      {/* Blog Top Nav */}
      <FadeIn delay={0} y={-10} className="w-full flex flex-wrap justify-between items-center gap-4 mb-14 border-b border-[var(--divider)] pb-6">
        <button
          type="button"
          onClick={onGoBack}
          className="ios-glass-pill flex items-center gap-2 px-4 py-2 rounded-full uppercase tracking-wider text-xs sm:text-sm font-medium cursor-pointer min-h-[44px]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Portfolio</span>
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

      <div className="w-full">
        {/* Hero Header */}
        <div className="text-center mb-12 select-none">
          <FadeIn delay={0.1} y={30}>
            <h2 className="hero-heading text-[2.5rem] sm:text-[8vw] md:text-[80px] font-black uppercase leading-none mb-4">
              Insights &amp; Ideas
            </h2>
            <p className="text-[var(--text-secondary)] font-normal text-sm sm:text-base uppercase tracking-wider max-w-xl mx-auto leading-relaxed">
              thoughts, tutorials, and reflections on Web development, UI/UX, and artificial intelligence.
            </p>
          </FadeIn>
        </div>

        {/* Filters and Search Bar */}
        <FadeIn delay={0.2} y={20} className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
              <Search size={16} aria-hidden="true" />
            </span>
            <input
              type="text"
              aria-label="Search articles"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ios-input w-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer min-h-[40px] ${
                  selectedCategory === category
                    ? 'ios-cta font-bold'
                    : 'ios-glass-pill'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Grid Feed */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {filteredPosts.map((post, i) => {
              const avgRating = getAverageRating(post);
              return (
                <FadeIn
                  key={post.id}
                  delay={i * 0.05}
                  y={30}
                  className="flex"
                >
                  <article
                    onClick={() => onPostSelect(post.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onPostSelect(post.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="ios-glass-card w-full overflow-hidden flex flex-col justify-between hover:scale-[1.015] active:scale-[0.985] cursor-pointer group text-left"
                  >
                    {/* Cover Image */}
                    <div className="w-full h-48 overflow-hidden relative border-b border-[var(--glass-border)]">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                      />
                      <span className="ios-glass-pill absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold">
                        {post.category}
                      </span>
                    </div>

                    {/* Metadata & Title */}
                    <div className="p-6 flex-grow flex flex-col justify-between select-none">
                      <div>
                        <div className="flex justify-between items-center text-xs text-[var(--text-muted)] mb-3 font-medium">
                          <span>{post.date}</span>
                          <span aria-hidden="true">•</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="text-lg font-bold uppercase tracking-tight text-[var(--text-primary)] mb-3 leading-tight group-hover:text-[var(--accent)] transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] font-normal leading-relaxed line-clamp-3 mb-6">
                          {post.content}
                        </p>
                      </div>

                      {/* Card Bottom Stats */}
                      <div className="flex justify-between items-center border-t border-[var(--divider)] pt-4 text-xs text-[var(--text-secondary)] font-medium">
                        <div className="flex items-center gap-1.5">
                          <Heart size={14} className="text-rose-500" aria-hidden="true" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {avgRating !== 0 && (
                            <div className="flex items-center gap-1">
                              <Star size={13} className="text-[var(--palette-gold)] fill-[var(--palette-gold)]" aria-hidden="true" />
                              <span className="text-[var(--palette-gold)] font-bold">{avgRating}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <MessageSquare size={13} aria-hidden="true" />
                            <span>{post.reviews ? post.reviews.length : 0}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        ) : (
          <FadeIn delay={0} y={15} className="ios-glass-card text-center py-20 select-none">
            <p className="text-[var(--text-muted)] uppercase tracking-widest text-sm font-medium">
              No articles found matching your criteria.
            </p>
          </FadeIn>
        )}

        {/* Shared Footer Section */}
        <Footer onNavClick={onNavClick} />
      </div>
    </div>
  );
};

export default BlogHome;
