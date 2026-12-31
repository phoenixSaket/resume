import { PROJECTS, findProject } from './projects';
import { techIconPath } from './tech-icons';

describe('PROJECTS', () => {
  it('should have a unique slug for every project', () => {
    expect(new Set(PROJECTS.map(p => p.slug)).size).toBe(PROJECTS.length);
  });

  it('should have an icon for every technology, so none shows as a text chip', () => {
    const missing = PROJECTS.flatMap(p => p.stack).filter(name => !techIconPath(name));
    expect(missing).toEqual([]);
  });

  it('should never link to a private repository', () => {
    const privateRepos = ['inkstead', 'photocraft-android', 'lightcraft-android', 'macCompanion', 'Receipter',
      'digital_twin', 'TokenMeter', 'GitHubGrid', 'bill-printer'];
    const links = PROJECTS.flatMap(p => [p.link, p.secondaryLink?.url ?? '']);
    for (const repo of privateRepos) {
      const url = `https://github.com/phoenixSaket/${repo}`;
      expect(links.filter(l => l === url || l.startsWith(url + '/'))).toEqual([]);
    }
  });

  it('should credit the original project on the Android ports', () => {
    for (const slug of ['photocraft', 'lightcraft']) {
      const port = findProject(slug);
      expect(port?.description).toContain('unofficial');
      expect(port?.description).toContain('ArtCraft team');
      expect(port?.secondaryLink?.url).toBe(`https://github.com/storytold/${slug}`);
    }
  });

  it('should give every download a platform, requirements, setup steps and direct file links', () => {
    const withDownloads = PROJECTS.filter(p => p.downloads?.length);
    expect(withDownloads.map(p => p.slug)).toEqual(['mac-companion', 'token-meter', 'bill-printer', 'github-grid',
      'photocraft', 'lightcraft', 'reviews-dashboard']);
    for (const d of withDownloads.flatMap(p => p.downloads!)) {
      expect(d.platform && d.requires && d.version).toBeTruthy();
      expect(d.steps.length).toBeGreaterThan(0);
      expect(d.files.length).toBeGreaterThan(0);
      for (const file of d.files) {
        expect(file.url).toMatch(/^https:\/\/github\.com\/phoenixSaket\/.+\.(apk|dmg|pkg|zip|tar\.gz)$/);
      }
    }
  });
});
