import assert from 'node:assert/strict';
import test from 'node:test';
import { parseRouteFromLocation, buildPathForRoute } from '../src/utils/routing.ts';
import { isCircularRootUrl, isTodoPlaceholderUrl } from '../src/config/socials.ts';

test('routing parser handles portfolio, blog, post slug, and dashboard paths', () => {
  assert.deepEqual(parseRouteFromLocation('/'), { view: 'portfolio', postId: null });
  assert.deepEqual(parseRouteFromLocation('/blog'), { view: 'blog', postId: null });
  assert.deepEqual(parseRouteFromLocation('/blog/'), { view: 'blog', postId: null });
  assert.deepEqual(parseRouteFromLocation('/blog/ai-medical-image'), {
    view: 'post',
    postId: 'ai-medical-image',
  });
  assert.deepEqual(parseRouteFromLocation('/blog/hello%20world'), {
    view: 'post',
    postId: 'hello world',
  });
  assert.deepEqual(parseRouteFromLocation('/dashboard'), { view: 'dashboard', postId: null });
  assert.deepEqual(parseRouteFromLocation('/unknown'), { view: 'portfolio', postId: null });
});

test('route builder produces clean canonical URLs', () => {
  assert.equal(buildPathForRoute('portfolio'), '/');
  assert.equal(buildPathForRoute('blog'), '/blog');
  assert.equal(buildPathForRoute('post', 'ai-medical-image'), '/blog/ai-medical-image');
  assert.equal(buildPathForRoute('dashboard'), '/dashboard');
});

test('circular root and TODO URL guards reject circular links', () => {
  assert.equal(isCircularRootUrl('https://menni.in'), true);
  assert.equal(isCircularRootUrl('https://menni.in/'), true);
  assert.equal(isCircularRootUrl('https://github.com/kiran-web-development'), true);
  assert.equal(isCircularRootUrl('https://github.com/kiran-web-development/ai-medical-image-system'), false);
  assert.equal(isTodoPlaceholderUrl('#todo-ai-medical-live-url'), true);
  assert.equal(isTodoPlaceholderUrl('https://github.com/mennikiran/Btech-Memories'), false);
});
