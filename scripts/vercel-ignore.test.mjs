import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldBuild } from './vercel-ignore.mjs';

test('only the configured Bonde project and main/staging source may build', () => {
  const project = { id: 'expected-project', repository: 'Bonde-Technologies/Bonde-App' };
  const base = { VERCEL_GIT_REPO_OWNER: 'Bonde-Technologies', VERCEL_GIT_REPO_SLUG: 'Bonde-App',
    VERCEL_PROJECT_ID: 'expected-project', VERCEL_ENV: 'preview', VERCEL_GIT_COMMIT_REF: 'staging' };
  assert.equal(shouldBuild(base, project), true);
  assert.equal(shouldBuild({ ...base, VERCEL_ENV: 'production', VERCEL_GIT_COMMIT_REF: 'main' }, project), true);
  assert.equal(shouldBuild({ ...base, VERCEL_GIT_REPO_OWNER: 'bonde-technologies' }, project), true);
  for (const override of [{ VERCEL_GIT_REPO_OWNER: 'pappycoder' }, { VERCEL_GIT_REPO_OWNER: undefined },
    { VERCEL_GIT_REPO_SLUG: 'other' }, { VERCEL_PROJECT_ID: 'other-project' },
    { VERCEL_GIT_COMMIT_REF: 'feature' }, { VERCEL_ENV: 'production' }, { VERCEL_GIT_COMMIT_REF: 'main' }])
    assert.equal(shouldBuild({ ...base, ...override }, project), false);
  // Project identity is checked when exposed; Git identity is mandatory even in an early ignore step.
  assert.equal(shouldBuild({ ...base, VERCEL_PROJECT_ID: undefined }, project), true);
});
