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
    const links = PROJECTS.flatMap(p => [p.link, p.website ?? '', p.secondaryLink?.url ?? '']);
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

  it('should give every download requirements, steps and a way to find its newest file', () => {
    for (const p of PROJECTS.filter(p => p.downloads)) {
      for (const d of p.downloads!) {
        expect(d.platform && d.requires && d.steps.length && d.files.length).toBeTruthy();
        expect(d.files.every(f => f.url || p.builds)).withContext(p.slug).toBeTrue();
      }
    }
  });

  it('should not name a version in a download, so a new release needs no change here', () => {
    expect(JSON.stringify(PROJECTS.map(p => p.downloads ?? []))).not.toMatch(/releases\/download|\d+\.\d+/);
  });
});
