import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  sanityClient,
  createSanityWriteClient,
  verifySanityToken,
  type SanityHeroData,
  type SanityAboutData,
  type SanitySkillCategory,
  type SanityProject,
  type SanityBlogDoc,
} from './sanityClient';
import BackgroundStack from './components/BackgroundStack';
import ThemeAndMotionBar, { type ThemeMode } from './components/ThemeAndMotionBar';
import { usePageTextScramble } from './utils/textScramble';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import BlogHome from './components/BlogHome';
import BlogPostDetail from './components/BlogPostDetail';
import BlogDashboard, { type DashboardAuthSession } from './components/BlogDashboard';
import type { BlogPost, Review } from './types/blog';
import {
  parseRouteFromLocation,
  buildPathForRoute,
  type AppView,
} from './utils/routing';

const SESSION_AUTH_KEY = 'kiran_sanity_dashboard_session';
const THEME_STORAGE_KEY = 'kiran_portfolio_theme';

// Preloaded default blogs to match Menni Kiran Kumar's background
const DEFAULT_POSTS: BlogPost[] = [
  {
    id: 'ai-medical-image',
    title: 'Integrating AI in Modern Medical Image Analysis',
    category: 'AI & React',
    readTime: '6 min read',
    date: 'Jun 08, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    status: 'published',
    views: 342,
    likes: 48,
    content: `AI-powered analysis of medical images is revolutionizing clinical diagnostics. In this article, we explore how deep learning models are trained on DICOM datasets and how to build a web-based interface using React, Vite, and TypeScript to visualize predictions in real time.\n\nFirst, we tackle DICOM parsing. Since browser environments cannot read raw DICOM headers out of the box, we utilize specialized parsers to extract pixel arrays and metadata (like patient data and pixel spacing). Once parsed, the rendering canvas maps the Hounsfield units to 8-bit grayscale values.\n\nNext, we integrate the computer vision inference layer. We discuss setting up client-side ONNX Runtime Web instances or secure endpoints. The article details how user tasks are logged and managed efficiently in our database to track patient diagnostics history.`,
    reviews: [
      { name: 'Dr. Suresh', rating: 5, comment: 'Great outline on DICOM rendering. Very relevant for my research.', date: 'Jun 09, 2026' },
      { name: 'Anil Kumar', rating: 4, comment: 'Slick UI implementation. Can you share the ONNX runtime configuration?', date: 'Jun 10, 2026' },
    ],
  },
  {
    id: 'supabase-gallery',
    title: 'Designing a Collaborative Gallery with Supabase Auth',
    category: 'Web & Supabase',
    readTime: '4 min read',
    date: 'May 24, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    status: 'published',
    views: 215,
    likes: 32,
    content: `Authentication and storage management are two core pillars of modern web apps. Let's walk through building KMG Photography Gallery—a collaborative sharing platform where users can create profiles, upload images, and interact in real time.\n\nWe utilize Supabase for authentication and database management. Email/password authentication is wired through standard hook wrappers, giving users a seamless sign-up and session experience. Row-Level Security (RLS) is enabled on our tables to guarantee that only the post owners can edit or delete their uploaded graphics.\n\nFor file uploads, we configure Supabase Storage buckets. The user drags an image, we perform client-side optimization to compress it, upload it via the Supabase SDK, and store the public URL in our media table. High-speed caching is configured to ensure fast loading on grid views.`,
    reviews: [
      { name: 'Malli', rating: 5, comment: 'Beautiful integration. Love how you handled compression before uploading.', date: 'May 25, 2026' },
    ],
  },
  {
    id: 'hackathon-uiux',
    title: 'UI/UX Strategies for Hackathon Winning Submissions',
    category: 'Team Lead',
    readTime: '5 min read',
    date: 'Apr 15, 2026',
    image: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    status: 'published',
    views: 410,
    likes: 65,
    content: `In hackathons like Cynosure 2K25, visual appeal and seamless UX make up half the victory. Leading a team of developers requires clear guidelines, wireframing, and interactive visual designs that make the submission stand out.\n\nWe focus on styling foundations: typography, layout, and visual feedback. Using a high-contrast dark theme combined with curated color gradients (such as matching our metallic headers) will wow judges at first glance.\n\nWe discuss how to build rapid prototypes, use Framer Motion for micro-animations that show polished effort, and create clear user flows that communicate product value in under 2 minutes of demonstration.`,
    reviews: [
      { name: 'Rajesh M.', rating: 5, comment: 'Winning lead strategies indeed! Our team used similar layout grids.', date: 'Apr 16, 2026' },
      { name: 'Kavitha P.', rating: 4, comment: 'Simple, effective tips. Color selections are key in visual pitches.', date: 'Apr 17, 2026' },
      { name: 'Ganesh', rating: 5, comment: 'A complete masterclass for Cynosure competitors!', date: 'Apr 18, 2026' },
    ],
  },
];

function loadInitialPosts(): BlogPost[] {
  const saved = localStorage.getItem('kiran_blog_posts');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Fall back to default posts if stored JSON is malformed
    }
  }
  localStorage.setItem('kiran_blog_posts', JSON.stringify(DEFAULT_POSTS));
  return DEFAULT_POSTS;
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

function getInitialReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function loadSavedSession(): DashboardAuthSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.token && parsed?.user?.id) return parsed;
  } catch {
    // Ignore malformed session storage
  }
  return null;
}

function App() {
  const initialRoute = parseRouteFromLocation(window.location.pathname);
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(initialRoute.postId);
  const [posts, setPosts] = useState<BlogPost[]>(loadInitialPosts);
  const [heroData, setHeroData] = useState<SanityHeroData | null>(null);
  const [aboutData, setAboutData] = useState<SanityAboutData | null>(null);
  const [skillsData, setSkillsData] = useState<SanitySkillCategory[] | null>(null);
  const [projectsData, setProjectsData] = useState<SanityProject[] | null>(null);

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [motionPaused, setMotionPaused] = useState<boolean>(getInitialReducedMotion);

  const [authSession, setAuthSession] = useState<DashboardAuthSession | null>(loadSavedSession);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cmsNotice, setCmsNotice] = useState<string | null>(null);

  // Sync theme attribute & color-scheme CSS property
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Sync motion pause attribute & listen for OS reduced-motion preference changes
  useEffect(() => {
    document.documentElement.setAttribute('data-motion-paused', String(motionPaused));
  }, [motionPaused]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setMotionPaused(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Sync browser Back / Forward navigation with view state
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation(window.location.pathname);
      setCurrentView(next.view);
      setSelectedPostId(next.postId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((view: AppView, postId: string | null = null) => {
    const targetPath = buildPathForRoute(view, postId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view, postId }, '', targetPath);
    }
    setCurrentView(view);
    setSelectedPostId(postId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Ponytail-style full-page text scramble on scroll & view switches
  usePageTextScramble(
    `${currentView}:${selectedPostId || ''}:${authSession ? 'auth' : 'guest'}`,
    motionPaused
  );

  // Fetch Sanity CMS data and subscribe to live updates
  useEffect(() => {
    const fetchData = async () => {
      try {
        const hero = await sanityClient.fetch(`*[_type == "hero"][0] {
          ...,
          "resumeFileUrl": resumeFile.asset->url,
          "profileImageUrl": profileImage.asset->url
        }`);
        if (hero) setHeroData(hero);

        const about = await sanityClient.fetch(`*[_type == "about"][0] {
          ...,
          "moonImageUrl": moonImage.asset->url,
          "legoImageUrl": legoImage.asset->url,
          "decorObject1Url": decorObject1.asset->url,
          "decorObject2Url": decorObject2.asset->url
        }`);
        if (about) setAboutData(about);

        const skills = await sanityClient.fetch(`*[_type == "skillCategory"] | order(num asc)`);
        if (skills && skills.length > 0) setSkillsData(skills);

        const projects = await sanityClient.fetch(`*[_type == "project"] | order(num asc) {
          ...,
          "imageUrl": image.asset->url
        }`);
        if (projects && projects.length > 0) setProjectsData(projects);

        const blogs = await sanityClient.fetch<SanityBlogDoc[]>(`*[_type == "blogPost"] | order(date desc) {
          ...,
          "imageUrl": coverImage.asset->url
        }`);
        if (blogs && blogs.length > 0) {
          const mappedBlogs: BlogPost[] = blogs.map((b: SanityBlogDoc) => ({
            id: b.slug?.current || b._id,
            sanityId: b._id,
            title: b.title,
            category: b.category,
            readTime: b.readTime,
            date: b.date,
            image: b.imageUrl || DEFAULT_POSTS[0].image,
            status: b.status || 'published',
            views: b.views || 0,
            likes: b.likes || 0,
            content: b.content,
            reviews: b.reviews || [],
          }));
          setPosts(mappedBlogs);
        }
      } catch (err) {
        console.warn('Failed to fetch from Sanity, using local data:', err);
      }
    };

    fetchData();

    const subscription = sanityClient
      .listen(`*[_type in ["hero", "about", "skillCategory", "project", "blogPost"]]`)
      .subscribe(() => {
        fetchData();
      });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const savePosts = (updatedPosts: BlogPost[]) => {
    setPosts(updatedPosts);
    localStorage.setItem('kiran_blog_posts', JSON.stringify(updatedPosts));
  };

  const handleSignIn = async (token: string) => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const user = await verifySanityToken(token);
      const nextSession: DashboardAuthSession = { user, token: token.trim() };
      setAuthSession(nextSession);
      sessionStorage.setItem(SESSION_AUTH_KEY, JSON.stringify(nextSession));
      setCmsNotice('Authenticated with Sanity CMS. Live dashboard writes enabled.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : null;
      setAuthError(
        msg || 'Authentication failed. Check your Sanity API token and CORS settings.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = () => {
    setAuthSession(null);
    setCmsNotice(null);
    sessionStorage.removeItem(SESSION_AUTH_KEY);
  };

  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (id: string) => {
    if (currentView !== 'portfolio') {
      navigateTo('portfolio');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // 1. Increment Views & Select Post
  const handlePostSelect = (id: string) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, views: p.views + 1 } : p
    );
    savePosts(updated);
    navigateTo('post', id);
  };

  // 2. Click Like
  const handleLikePost = (id: string) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    savePosts(updated);
  };

  // 3. Add Review
  const handleAddReview = (id: string, review: Review) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, reviews: [review, ...(p.reviews || [])] } : p
    );
    savePosts(updated);
  };

  // 4. Create Article (gated behind verified Sanity authSession)
  const handleCreatePost = async (
    newPost: Omit<BlogPost, 'id' | 'views' | 'likes' | 'reviews' | 'date'>
  ) => {
    if (!authSession) return;
    const slug =
      newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
      '-' +
      Date.now();
    const post: BlogPost = {
      ...newPost,
      id: slug,
      views: Math.floor(Math.random() * 50) + 10,
      likes: Math.floor(Math.random() * 5) + 2,
      reviews: [],
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };
    savePosts([post, ...posts]);

    try {
      const writeClient = createSanityWriteClient(authSession.token);
      const created = await writeClient.create({
        _type: 'blogPost',
        title: post.title,
        slug: { _type: 'slug', current: slug },
        category: post.category,
        readTime: post.readTime,
        date: post.date,
        status: post.status,
        views: post.views,
        likes: post.likes,
        content: post.content,
        reviews: [],
      });
      setPosts((prev) => {
        const next = prev.map((item) =>
          item.id === slug ? { ...item, sanityId: created._id } : item
        );
        localStorage.setItem('kiran_blog_posts', JSON.stringify(next));
        return next;
      });
      setCmsNotice(`Saved "${post.title}" to Sanity CMS and local storage.`);
    } catch {
      setCmsNotice('Saved locally; Sanity write failed (check editor token permissions).');
    }
  };

  // 5. Update Article
  const handleUpdatePost = async (updatedPost: BlogPost) => {
    if (!authSession) return;
    const updated = posts.map((p) => (p.id === updatedPost.id ? updatedPost : p));
    savePosts(updated);

    if (updatedPost.sanityId) {
      try {
        const writeClient = createSanityWriteClient(authSession.token);
        await writeClient
          .patch(updatedPost.sanityId)
          .set({
            title: updatedPost.title,
            category: updatedPost.category,
            readTime: updatedPost.readTime,
            content: updatedPost.content,
            status: updatedPost.status,
          })
          .commit();
        setCmsNotice(`Updated "${updatedPost.title}" in Sanity CMS.`);
      } catch {
        setCmsNotice('Updated locally; Sanity patch failed (check editor token permissions).');
      }
    }
  };

  // 6. Delete Article
  const handleDeletePost = async (id: string) => {
    if (!authSession) return;
    const target = posts.find((p) => p.id === id);
    if (window.confirm('Are you sure you want to delete this article?')) {
      const updated = posts.filter((p) => p.id !== id);
      savePosts(updated);

      if (target?.sanityId) {
        try {
          const writeClient = createSanityWriteClient(authSession.token);
          await writeClient.delete(target.sanityId);
          setCmsNotice(`Deleted "${target.title}" from Sanity CMS.`);
        } catch {
          setCmsNotice('Deleted locally; Sanity delete failed (check editor token permissions).');
        }
      }
    }
  };

  // 7. Toggle published/draft status
  const handleToggleStatus = async (id: string) => {
    if (!authSession) return;
    const target = posts.find((p) => p.id === id);
    if (!target) return;
    const nextStatus = target.status === 'published' ? ('draft' as const) : ('published' as const);
    const updated = posts.map((p) =>
      p.id === id ? { ...p, status: nextStatus } : p
    );
    savePosts(updated);

    if (target.sanityId) {
      try {
        const writeClient = createSanityWriteClient(authSession.token);
        await writeClient.patch(target.sanityId).set({ status: nextStatus }).commit();
        setCmsNotice(`Updated "${target.title}" status to ${nextStatus} in Sanity CMS.`);
      } catch {
        setCmsNotice('Updated status locally; Sanity patch failed.');
      }
    }
  };

  const selectedPost = posts.find((p) => p.id === selectedPostId);

  const renderActiveView = () => {
    if (currentView === 'blog') {
      return (
        <BlogHome
          posts={posts}
          onPostSelect={handlePostSelect}
          onGoBack={() => navigateTo('portfolio')}
          onGoToDashboard={() => navigateTo('dashboard')}
          onNavClick={handleNavClick}
        />
      );
    }

    if (currentView === 'post') {
      if (selectedPost) {
        return (
          <BlogPostDetail
            post={selectedPost}
            onGoBack={() => navigateTo('blog')}
            onGoToDashboard={() => navigateTo('dashboard')}
            onLike={handleLikePost}
            onAddReview={handleAddReview}
            onNavClick={handleNavClick}
          />
        );
      }

      return (
        <div className="min-h-screen w-full px-[clamp(14px,2vw,28px)] pt-24 pb-20 flex items-center justify-center">
          <div className="ios-glass-card p-8 text-center max-w-md w-full flex flex-col gap-4">
            <h2 className="text-xl font-black uppercase tracking-wider">Article Not Found</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              The requested blog post could not be located.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('blog')}
              className="ios-cta rounded-full py-2.5 px-6 text-xs uppercase tracking-widest font-semibold cursor-pointer min-h-[44px]"
            >
              Back to Blog Feed
            </button>
          </div>
        </div>
      );
    }

    if (currentView === 'dashboard') {
      return (
        <BlogDashboard
          posts={posts}
          authSession={authSession}
          authBusy={authBusy}
          authError={authError}
          cmsNotice={cmsNotice}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onGoBack={() => navigateTo('blog')}
          onCreatePost={handleCreatePost}
          onUpdatePost={handleUpdatePost}
          onDeletePost={handleDeletePost}
          onToggleStatus={handleToggleStatus}
          onNavClick={handleNavClick}
        />
      );
    }

    return (
      <>
        <HeroSection
          heroData={heroData}
          onContactClick={handleScrollToContact}
          onNavClick={(id) => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onBlogClick={() => navigateTo('blog')}
        />
        <MarqueeSection resumeFileUrl={heroData?.resumeFileUrl} />
        <AboutSection aboutData={aboutData} onContactClick={handleScrollToContact} />
        <SkillsSection skills={skillsData || undefined} />
        <ProjectsSection projects={projectsData || undefined} />
        <ContactSection onNavClick={handleNavClick} />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'user' : 'never'}>
      <BackgroundStack theme={theme} motionPaused={motionPaused} />

      <ThemeAndMotionBar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />

      <main
        id="app-shell"
        className="w-full min-h-screen text-[var(--text-primary)] overflow-x-clip relative z-10"
      >
        {renderActiveView()}
      </main>
    </MotionConfig>
  );
}

export default App;
