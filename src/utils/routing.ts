export type AppView = 'portfolio' | 'blog' | 'dashboard' | 'post';

export interface RouteState {
  view: AppView;
  postId: string | null;
}

export function parseRouteFromLocation(pathname: string): RouteState {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/blog') {
    return { view: 'blog', postId: null };
  }
  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length));
    return slug ? { view: 'post', postId: slug } : { view: 'blog', postId: null };
  }
  if (path === '/dashboard') {
    return { view: 'dashboard', postId: null };
  }
  return { view: 'portfolio', postId: null };
}

export function buildPathForRoute(view: AppView, postId?: string | null): string {
  if (view === 'blog') return '/blog';
  if (view === 'post' && postId) return `/blog/${encodeURIComponent(postId)}`;
  if (view === 'dashboard') return '/dashboard';
  return '/';
}
