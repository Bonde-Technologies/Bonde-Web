import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function shouldBuild(env, project) {
  const [owner, repo] = project.repository.split('/');
  return Boolean(owner && repo &&
    env.VERCEL_GIT_REPO_OWNER?.toLowerCase() === owner.toLowerCase() &&
    env.VERCEL_GIT_REPO_SLUG?.toLowerCase() === repo.toLowerCase() &&
    (!env.VERCEL_PROJECT_ID || env.VERCEL_PROJECT_ID === project.id) &&
    ((env.VERCEL_ENV === 'production' && env.VERCEL_GIT_COMMIT_REF === 'main') ||
     (env.VERCEL_ENV === 'preview' && env.VERCEL_GIT_COMMIT_REF === 'staging')));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let build = false;
  try { build = shouldBuild(process.env, JSON.parse(readFileSync('.env.vercel.example.json', 'utf8')).project); }
  catch { /* Missing configuration must skip, not publish from another source. */ }
  console.log(build ? 'Building the configured Bonde release source' : 'Skipping an unconfigured deployment source');
  // Vercel's ignore command uses 0 to skip, 1 to build.
  process.exitCode = build ? 1 : 0;
}
