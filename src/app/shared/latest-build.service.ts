import { Injectable } from '@angular/core';
import { BuildSource } from './projects';

export interface BuildFile {
  name: string;
  /** Direct link to the file, so a click starts the download. */
  url: string;
  size: number;
}

export interface LatestBuild {
  /** published = found; none = GitHub says nothing is published; unknown = GitHub could not be asked. */
  status: 'published' | 'none' | 'unknown';
  version?: string;
  files: BuildFile[];
}

/** Asks GitHub for a project's newest build, so the site never needs a change for a new version. */
@Injectable({ providedIn: 'root' })
export class LatestBuildService {

  /** Never rejects: a failed lookup is "unknown", and the page then links to GitHub instead. */
  async find(source: BuildSource): Promise<LatestBuild> {
    try {
      return await this.fromRelease(source.repo);
    } catch {
      return { status: 'unknown', files: [] };
    }
  }

  /** GitHub's "latest" skips drafts and pre-releases. */
  private async fromRelease(repo: string): Promise<LatestBuild> {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
    if (response.status === 404) return { status: 'none', files: [] };
    if (!response.ok) return { status: 'unknown', files: [] };
    const release: { tag_name: string; assets: { name: string; size: number; browser_download_url: string }[] } = await response.json();
    return {
      status: 'published',
      version: release.tag_name.replace(/^v/, ''),
      files: release.assets.map(a => ({ name: a.name, size: a.size, url: a.browser_download_url })),
    };
  }
}
