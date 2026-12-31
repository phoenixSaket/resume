import { LatestBuildService } from './latest-build.service';

describe('LatestBuildService', () => {
  const service = new LatestBuildService();
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

  it('should return the version and files of the latest release', async () => {
    spyOn(window, 'fetch').and.resolveTo(json({
      tag_name: 'v9.8.7', assets: [{ name: 'App-9.8.7-macOS.dmg', size: 5, browser_download_url: 'https://example.test/a.dmg' }],
    }));
    expect(await service.find({ repo: 'o/r' })).toEqual({
      status: 'published', version: '9.8.7', files: [{ name: 'App-9.8.7-macOS.dmg', size: 5, url: 'https://example.test/a.dmg' }],
    });
  });

  it('should tell "nothing published" apart from "could not ask"', async () => {
    const fetchSpy = spyOn(window, 'fetch').and.resolveTo(json({}, 404));
    expect((await service.find({ repo: 'o/r' })).status).toBe('none');
    fetchSpy.and.resolveTo(json({}, 403));
    expect((await service.find({ repo: 'o/r' })).status).toBe('unknown');
    fetchSpy.and.rejectWith(new TypeError('offline'));
    expect((await service.find({ repo: 'o/r' })).status).toBe('unknown');
  });
});
