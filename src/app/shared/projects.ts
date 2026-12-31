/**
 * Project data shared by the Work cards and the per-project pages.
 * Feature lists and facts come from each project's public GitHub repo (README, package.json, releases)
 * or, for private and client projects, only from the approved card text.
 */

export interface ProjectLink {
  url: string;
  text: string;
  icon: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface DownloadFile {
  /** Button text after "Download", e.g. "DMG" or "APK (64-bit)". */
  label: string;
  /** Direct link to the file, so a click starts the download. */
  url: string;
  size: string;
}

/** One platform's files and setup steps, shown in the Download section of the project page. */
export interface ProjectDownload {
  platform: string;
  requires: string;
  version: string;
  files: DownloadFile[];
  steps: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  detailedDescription: string;
  /** Empty when there is no public link (private repo or client work). */
  link: string;
  linkText?: string;
  linkIcon?: string;
  /** Optional second link, e.g. a backend repo. */
  secondaryLink?: ProjectLink;
  stack: string[];
  isClientProject: boolean;
  /** Square app icon shown left of the title on the card and the project page. */
  logo?: string;
  /** Cover image for the Work card. Empty hides the image area. */
  image: string;
  /** Extra screenshots for the project page carousel, shown after `image`. */
  gallery?: string[];
  warning: string;
  features: string[];
  facts: ProjectFact[];
  /** Builds a visitor can download, one entry per platform. */
  downloads?: ProjectDownload[];
}

const IMG = 'assets/Images/Projects/';
const LOGO = IMG + 'logos/';

export const PROJECTS: Project[] = [
  {
    slug: 'mac-companion',
    logo: LOGO + 'mac-companion.png',
    title: 'Mac Companion',
    description: 'Control a Mac from an Android tablet or phone, from anywhere, over your own Tailscale network, with live screen, trackpad gestures, a Mac-style keyboard and audio.',
    detailedDescription: 'A Swift menu-bar app and a Kotlin (Jetpack Compose) Android app. The Mac screen streams in HEVC or H.264 with hardware encoding and decoding, with a JPEG fallback and automatic quality for Wi-Fi and mobile data. It offers touch and trackpad modes with multi-finger gestures, docked, floating and split keyboards, Mac audio and speech-to-text. The Mac listens only on its Tailscale address and localhost, and each device pairs with a one-time QR code and its own token.',
    link: 'https://github.com/phoenixSaket/macCompanion-releases/releases/latest', linkText: 'GitHub releases', linkIcon: 'save_alt',
    stack: ['Swift', 'Kotlin', 'Jetpack Compose', 'Tailscale'],
    isClientProject: false, image: IMG + 'mac-companion-phone.jpg',
    gallery: [IMG + 'mac-companion-tablet-docked.png', IMG + 'mac-companion-tablet-floating.png', IMG + 'mac-companion-tablet-split-trackpad.png', IMG + 'mac-companion-mac-app.jpg'],
    warning: 'The Mac app is not notarized by Apple: right-click it and choose Open the first time.',
    features: [
      'Live Mac screen in HEVC or H.264 with hardware encoding and decoding, and a JPEG fallback',
      'Automatic stream quality for Wi-Fi and mobile data',
      'Touch and trackpad modes with multi-finger gestures',
      'Docked, floating and split Mac-style keyboards',
      'Mac audio on the tablet or phone, and speech-to-text',
      'The Mac listens only on its Tailscale address and localhost; each device pairs with a one-time QR code and its own token',
      'Both apps check for newer versions and offer to install them',
    ],
    facts: [
      { label: 'Mac app', value: 'Swift menu-bar app' },
      { label: 'Android app', value: 'Kotlin with Jetpack Compose' },
      { label: 'Network', value: 'Your own Tailscale network' },
      { label: 'Latest release', value: 'v0.5.6 (PKG, DMG, ZIP, APK)' },
    ],
    downloads: [
      {
        platform: 'macOS', requires: 'macOS 13 or later, and Tailscale', version: '0.5.6',
        files: [
          { label: 'PKG', url: 'https://github.com/phoenixSaket/macCompanion-releases/releases/download/v0.5.6/MacCompanion-0.5.6-macOS.pkg', size: '0.7 MB' },
          { label: 'DMG', url: 'https://github.com/phoenixSaket/macCompanion-releases/releases/download/v0.5.6/MacCompanion-0.5.6-macOS.dmg', size: '0.7 MB' },
          { label: 'ZIP', url: 'https://github.com/phoenixSaket/macCompanion-releases/releases/download/v0.5.6/MacCompanion-0.5.6-macOS.zip', size: '0.7 MB' },
        ],
        steps: [
          'Install Tailscale on the Mac and sign in.',
          'Run the PKG installer, or open the DMG and drag the app to Applications.',
          'The first time, right-click the app and choose Open, because it is not notarized by Apple.',
          'In the app window, click Turn On for Accessibility and for Screen Recording.',
        ],
      },
      {
        platform: 'Android', requires: 'Android 8 or newer, and Tailscale', version: '0.5.6',
        files: [
          { label: 'APK', url: 'https://github.com/phoenixSaket/macCompanion-releases/releases/download/v0.5.6/MacCompanion-0.5.6-android.apk', size: '9.4 MB' },
        ],
        steps: [
          'Install Tailscale on the tablet or phone and sign in to the same account as the Mac.',
          'Open the APK and allow installs from your browser or file manager when Android asks.',
          'On the Mac, choose Pair New Device. In the Android app, tap Scan QR code and scan it.',
          'Click Allow on the Mac.',
        ],
      },
    ],
  },
  {
    slug: 'receipter',
    logo: LOGO + 'receipter.png',
    title: 'Receipter',
    description: 'Scans a paper receipt on your device, reads items, tax, tip and total, and splits the bill among friends. Web and Android.',
    detailedDescription: 'A React web app and an Expo (React Native) Android app that share TypeScript packages. Receipts are read on the device with Google ML Kit or tesseract.js, and photos are never uploaded. Bills in USD or INR split equally, by shares, percentage, exact amounts or per item, and the app asks when a receipt is unclear. It runs device-only, or with Supabase accounts, row-level security, live sync, groups, notifications and spending charts.',
    link: '',
    stack: ['React', 'React Native', 'Expo', 'TypeScript', 'Supabase'],
    isClientProject: false, image: IMG + 'receipter-landing.png', warning: '',
    gallery: [IMG + 'receipter-bills.png', IMG + 'receipter-bills-mobile.png', IMG + 'receipter-bill-split.png', IMG + 'receipter-bill-split-mobile.png', IMG + 'receipter-group-detail.png', IMG + 'receipter-groups-mobile.png', IMG + 'receipter-new-bill.png'],
    features: [
      'Reads items, tax, tip and total from a paper receipt on the device, with Google ML Kit or tesseract.js',
      'Receipt photos are never uploaded',
      'Splits bills in USD or INR equally, by shares, percentage, exact amounts or per item',
      'Asks when a receipt is unclear',
      'Device-only mode, or Supabase accounts with row-level security and live sync',
      'Groups, notifications and spending charts',
    ],
    facts: [
      { label: 'Platforms', value: 'Web and Android' },
      { label: 'Apps', value: 'React web app and Expo (React Native) Android app sharing TypeScript packages' },
      { label: 'Backend', value: 'Optional Supabase' },
      { label: 'Source', value: 'Private repository, no public build' },
    ],
  },
  {
    slug: 'digital-twin',
    logo: LOGO + 'digital-twin.svg',
    title: 'Digital Twin',
    description: 'A digital twin that talks, sounds and looks like you, running on your own Mac, for hands-free video calls or text chat.',
    detailedDescription: 'A React and three.js interface with a Node.js brain service and Python FastAPI speech and video services. It detects speech and turn endings, transcribes with Whisper and can be interrupted mid-reply. It clones a voice from a few seconds of audio with Pocket TTS, and shows a lip-synced 3D avatar or a MuseTalk video twin. A local Ollama model replies, grounded in a persona and personal notes through hybrid retrieval.',
    link: '',
    stack: ['React', 'Three.js', 'NodeJS', 'Python', 'FastAPI', 'Ollama'],
    isClientProject: false, image: IMG + 'digital-twin-call.jpg', warning: '',
    gallery: [IMG + 'digital-twin-profiles.png', IMG + 'digital-twin-chat.png', IMG + 'digital-twin-onboarding.png', IMG + 'digital-twin-persona.png', IMG + 'digital-twin-appearance.png'],
    features: [
      'Hands-free video calls or text chat',
      'Detects speech and turn endings, transcribes with Whisper and can be interrupted mid-reply',
      'Clones a voice from a few seconds of audio with Pocket TTS',
      'Lip-synced 3D avatar or a MuseTalk video twin',
      'A local Ollama model replies, grounded in a persona and personal notes through hybrid retrieval',
    ],
    facts: [
      { label: 'Runs on', value: 'Your own Mac' },
      { label: 'Interface', value: 'React and three.js' },
      { label: 'Services', value: 'Node.js brain service, Python FastAPI speech and video services' },
      { label: 'Source', value: 'Private repository' },
    ],
  },
  {
    slug: 'token-meter',
    logo: LOGO + 'token-meter.png',
    title: 'TokenMeter',
    description: 'A macOS app and desktop widget that shows Claude Code token use and estimated cost, and the tokens saved by drafting with local models.',
    detailedDescription: 'Built with Swift, SwiftUI, WidgetKit and Swift Charts, with a companion command-line tool. It reports token use per day, session and model, with cost estimated at API list prices. Rule-based suggestions help cut usage, task types can be routed to local Ollama models or Claude, and a Discover tab lists new open models that fit the Mac and plugins that match local projects. Transcripts are read locally and never uploaded.',
    link: 'https://github.com/phoenixSaket/TokenMeter-releases/releases/latest', linkText: 'GitHub releases', linkIcon: 'save_alt',
    stack: ['Swift', 'SwiftUI', 'WidgetKit', 'Ollama'],
    isClientProject: false, image: IMG + 'token-meter-overview.png',
    gallery: [IMG + 'token-meter-suggestions.png', IMG + 'token-meter-routing.png'],
    warning: 'Requires macOS 15 or later. The app is not notarized by Apple.',
    features: [
      'Overview: today\'s Claude output, tokens saved by Ollama, estimated cost and cache reuse, over 1, 7, 30 or 90 days, with a daily chart and cost per model',
      'Sessions: a sortable table of token use and cost per Claude Code session',
      'Suggestions: local rules for spending fewer tokens, plus tips from a local model',
      'Routing: choose a local model or Claude for tests, docs, commit messages, images, web pages and mechanical edits',
      'Discover: the newest open models that fit the Mac\'s memory, and Claude Code plugins and skills that match local projects',
      'Desktop widget in small and medium sizes',
      'Reads Claude Code transcripts on the Mac; nothing is uploaded',
    ],
    facts: [
      { label: 'Requires', value: 'macOS 15 or later; Apple silicon recommended; Ollama optional' },
      { label: 'Built with', value: 'Swift, SwiftUI, WidgetKit and Swift Charts' },
      { label: 'Latest release', value: 'v1.0 (DMG, ZIP)' },
    ],
    downloads: [
      {
        platform: 'macOS', requires: 'macOS 15 or later', version: '1.0',
        files: [
          { label: 'DMG', url: 'https://github.com/phoenixSaket/TokenMeter-releases/releases/download/v1.0/TokenMeter-1.0-macOS.dmg', size: '1.7 MB' },
          { label: 'ZIP', url: 'https://github.com/phoenixSaket/TokenMeter-releases/releases/download/v1.0/TokenMeter-1.0-macOS.zip', size: '1.2 MB' },
        ],
        steps: [
          'Open the DMG, or unzip the ZIP, and move TokenMeter to Applications.',
          'Open the app. macOS blocks it the first time because it is not notarized, so go to System Settings > Privacy & Security and click Open Anyway.',
          'Once the app has opened, right-click the desktop, choose Edit Widgets and search for TokenMeter.',
        ],
      },
    ],
  },
  {
    slug: 'bill-printer',
    logo: LOGO + 'bill-printer.png',
    title: 'Bill Printer',
    description: 'An offline billing and invoice printing app for small shops, for Windows, macOS and Linux.',
    detailedDescription: 'An Electron app with an Angular interface, an Express server and a SQLite database. It creates GST-ready invoices, manages customers and product stock, and shows revenue, outstanding credit and low-stock products on a dashboard. Long bills print across several pages, data can be backed up and restored, the app checks for updates, and GitHub Actions builds the releases.',
    link: 'https://github.com/phoenixSaket/bill-printer-release/releases/latest', linkText: 'GitHub releases', linkIcon: 'save_alt',
    stack: ['Angular', 'Electron', 'NodeJS', 'Express', 'SQLite'],
    isClientProject: false, image: IMG + 'bill-printer-login.png',
    gallery: [IMG + 'bill-printer-dashboard.png', IMG + 'bill-printer-new-invoice.png', IMG + 'bill-printer-invoice-preview-print.png', IMG + 'bill-printer-products.png', IMG + 'bill-printer-customers.png'],
    warning: 'Builds are not code-signed, so Windows or macOS may show a warning on first launch.',
    features: [
      'Creates and prints GST-ready invoices; long bills print across several pages',
      'Manages customers and product stock',
      'Dashboard with revenue, outstanding credit and low-stock products',
      'Works offline; data stays in a local SQLite database and is kept across updates',
      'Backup and restore, and a built-in update check',
      'First launch sets up the shop name, username and password used to sign in',
    ],
    facts: [
      { label: 'Platforms', value: 'Windows 10/11, macOS (Apple silicon and Intel), Linux x64' },
      { label: 'Architecture', value: 'Electron app with an Angular interface, an Express server and SQLite' },
      { label: 'Releases', value: 'Built by GitHub Actions' },
      { label: 'Latest release', value: 'v1.1.0' },
    ],
    downloads: [
      {
        platform: 'Windows', requires: 'Windows 10 or 11, 64-bit', version: '1.1.0',
        files: [
          { label: 'ZIP', url: 'https://github.com/phoenixSaket/bill-printer-release/releases/download/v1.1.0/bill-printer-1.1.0-win32-x64.zip', size: '118 MB' },
        ],
        steps: [
          'Unzip the file and run bill-printer.exe.',
          'If SmartScreen warns, click More info, then Run anyway.',
          'Set up the shop name, username and password on the first launch.',
        ],
      },
      {
        platform: 'macOS', requires: 'Apple silicon or Intel', version: '1.1.0',
        files: [
          { label: 'Apple silicon', url: 'https://github.com/phoenixSaket/bill-printer-release/releases/download/v1.1.0/bill-printer-1.1.0-darwin-arm64.zip', size: '117 MB' },
          { label: 'Intel', url: 'https://github.com/phoenixSaket/bill-printer-release/releases/download/v1.1.0/bill-printer-1.1.0-darwin-x64.zip', size: '110 MB' },
        ],
        steps: [
          'Unzip the file and move bill-printer.app to Applications.',
          'Right-click the app and choose Open.',
          'If macOS says that the app is damaged, run this in Terminal and open it again: xattr -cr /Applications/bill-printer.app',
          'Set up the shop name, username and password on the first launch.',
        ],
      },
      {
        platform: 'Linux', requires: '64-bit (x64)', version: '1.1.0',
        files: [
          { label: 'TAR.GZ', url: 'https://github.com/phoenixSaket/bill-printer-release/releases/download/v1.1.0/bill-printer-1.1.0-linux-x64.tar.gz', size: '105 MB' },
        ],
        steps: [
          'Extract it: tar -xzf bill-printer-1.1.0-linux-x64.tar.gz',
          'Open the bill-printer-linux-x64 folder and run ./bill-printer',
          'Set up the shop name, username and password on the first launch.',
        ],
      },
    ],
  },
  {
    slug: 'inkstead',
    logo: LOGO + 'inkstead.svg',
    title: 'Inkstead',
    description: 'An offline editor for Android tablets that handles photos, vector art, page layouts and PDFs in one app, with no account.',
    detailedDescription: 'A Kotlin and Jetpack Compose app where every project opens in the same editor, with a Vector, Pixel and Layout switch that changes the tools and not the document. Its core editing logic is pure Kotlin with unit tests, and one renderer draws the screen, thumbnails and exports. Content-aware removal runs on the device, and PDF edits replace only the text that changes. The only network call is a check for a newer version.',
    link: 'https://github.com/phoenixSaket/inkstead-releases', linkText: 'GitHub', linkIcon: 'open_in_new',
    stack: ['Kotlin', 'Jetpack Compose', 'Android'],
    isClientProject: false, image: IMG + 'inkstead-photo.webp',
    gallery: [IMG + 'inkstead-landing.webp', IMG + 'inkstead-vector.webp', IMG + 'inkstead-layout.webp'],
    warning: 'The first public build is not out yet. It will appear on the GitHub page.',
    features: [
      'Pixel: selections, content-aware removal, clone, paint, dodge, burn, blur and sharpen brushes, and masks',
      'Vector: pen and node tools, combined shapes, gradients, blend modes and shadows',
      'Layout: documents with many pages, exported as one PDF',
      'PDF editing: tap a line of text to change or delete it, and everything else keeps its original fonts and vectors',
      'Photo adjustments with tone curves, levels, looks, crop and rotate',
      'Import your own TTF and OTF fonts',
      'Exports PNG, JPEG, SVG and PDF',
      'Projects stay on the device, with no account, ads or analytics',
    ],
    facts: [
      { label: 'Platform', value: 'Android 8 or newer, designed for tablets' },
      { label: 'Built with', value: 'Kotlin, Jetpack Compose and Material 3' },
      { label: 'PDF library', value: 'PdfBox-Android (Apache 2.0)' },
      { label: 'Status', value: 'v0.4.0 in development, no public build yet' },
      { label: 'Source', value: 'Private repository' },
    ],
  },
  {
    slug: 'qa-agent',
    logo: LOGO + 'qa-agent.svg',
    title: 'QA Agent',
    description: 'An LLM agent that tests Android apps: it plans steps, drives an emulator through ADB and records the bugs it finds.',
    detailedDescription: 'A Node.js, Express and Socket.IO backend with an Angular dashboard. Given a mission, the agent reads the UI hierarchy and source code context, plans each step with Gemini or a local Ollama model, and executes it through ADB. It records bugs with screenshots, keeps a knowledge base, and asks for approval before injecting debug logs. The dashboard shows a live device preview, a log stream and a knowledge viewer.',
    link: 'https://github.com/phoenixSaket/qa-agent-ui', linkText: 'GitHub', linkIcon: 'code',
    stack: ['Angular', 'NodeJS', 'Express', 'Socket.IO', 'Gemini', 'Ollama'],
    isClientProject: false, image: IMG + 'qa-agent-mission-setup.png', warning: '',
    gallery: [IMG + 'qa-agent-log-stream.png', IMG + 'qa-agent-settings.png', IMG + 'qa-agent-issues.png'],
    features: [
      'Takes a mission and reads the UI hierarchy and source code context',
      'Plans each step with Gemini or a local Ollama model',
      'Executes each step on an Android emulator through ADB',
      'Records bugs with screenshots and keeps a knowledge base',
      'Asks for approval before injecting debug logs',
      'Dashboard with a live device preview, a log stream and a knowledge viewer',
    ],
    facts: [
      { label: 'Backend', value: 'Node.js, Express and Socket.IO' },
      { label: 'Models', value: 'Gemini or a local Ollama model' },
      { label: 'Dashboard', value: 'Angular with Tailwind CSS' },
      { label: 'Device control', value: 'ADB' },
    ],
  },
  {
    slug: 'github-grid',
    title: 'GitHub Grid',
    description: 'A macOS desktop widget that shows a GitHub contribution graph, with no token or sign-in.',
    detailedDescription: 'Built with SwiftUI and WidgetKit in four sizes. It reads the public contributions page, and the larger sizes show the yearly total, current streak, longest streak and best day. It refreshes every 30 minutes, keeps showing the last good data when offline and follows light and dark mode.',
    link: 'https://github.com/phoenixSaket/GitHubGrid-releases/releases/latest', linkText: 'GitHub releases', linkIcon: 'save_alt',
    stack: ['Swift', 'SwiftUI', 'WidgetKit'],
    isClientProject: false, image: IMG + 'github-grid-app.png',
    warning: 'Requires macOS 14 or later. The app is not notarized by Apple.',
    features: [
      'Reads the public contributions page, with no token or sign-in',
      'Four sizes: small (recent weeks and total), medium (grid with month labels), large and extra large (full year)',
      'Larger sizes show the yearly total, current streak, longest streak, best day and a legend',
      'Refreshes every 30 minutes and retries after 10 minutes on failure',
      'Keeps showing the last good data when offline',
      'Follows light and dark mode and the tinted widget style',
      'Right-click to change the username; click to open the GitHub profile',
    ],
    facts: [
      { label: 'Requires', value: 'macOS 14 or later' },
      { label: 'Built with', value: 'SwiftUI and WidgetKit' },
      { label: 'Latest release', value: 'v1.0 (DMG, ZIP)' },
    ],
    downloads: [
      {
        platform: 'macOS', requires: 'macOS 14 or later', version: '1.0',
        files: [
          { label: 'DMG', url: 'https://github.com/phoenixSaket/GitHubGrid-releases/releases/download/v1.0/GitHubGrid-1.0-macOS.dmg', size: '0.4 MB' },
          { label: 'ZIP', url: 'https://github.com/phoenixSaket/GitHubGrid-releases/releases/download/v1.0/GitHubGrid-1.0-macOS.zip', size: '0.2 MB' },
        ],
        steps: [
          'Open the DMG, or unzip the ZIP, and move GitHub Grid to Applications.',
          'Open the app. macOS blocks it the first time because it is not notarized, so go to System Settings > Privacy & Security and click Open Anyway.',
          'Once the app has opened, right-click the desktop, choose Edit Widgets and search for GitHub.',
        ],
      },
    ],
  },
  {
    slug: 'photocraft',
    logo: LOGO + 'photocraft.png',
    title: 'PhotoCraft for Android',
    description: 'An unofficial Android tablet port of PhotoCraft, the open-source image editor by the ArtCraft team. Works offline, with no login.',
    detailedDescription: 'PhotoCraft is an open-source desktop image editor written in Rust by the ArtCraft team. This port runs its engine and interface on Android tablets. The port adds an Android app shell, a bridge to the Android file picker, touch and stylus handling and crash recovery.',
    link: 'https://github.com/phoenixSaket/photocraft-android-releases', linkText: 'GitHub', linkIcon: 'open_in_new',
    secondaryLink: { url: 'https://github.com/storytold/photocraft', text: 'Original project', icon: 'open_in_new' },
    stack: ['Rust', 'Android'],
    isClientProject: false, image: '',
    warning: 'Unofficial port, not made, endorsed or supported by the ArtCraft team.',
    features: [
      'Opens and saves files through the Android file picker',
      'Opens images that other apps share with it',
      'Larger touch targets, and stylus pressure kept separate from finger touch',
      'Autosaves for recovery if Android closes the app in the background',
      'Works offline, with no login',
    ],
    facts: [
      { label: 'Role', value: 'Android port; the original app is by the ArtCraft team' },
      { label: 'Requires', value: 'Android 9 or newer, 64-bit or 32-bit ARM' },
      { label: 'Latest version', value: '0.24.6-android.2' },
      { label: 'License', value: 'MIT or Apache-2.0, like the original' },
    ],
    downloads: [
      {
        platform: 'Android tablets', requires: 'Android 9 or newer', version: '0.24.6-android.2',
        files: [
          { label: 'APK (64-bit)', url: 'https://github.com/phoenixSaket/photocraft-android-releases/raw/main/PhotoCraft-arm64.apk', size: '80 MB' },
          { label: 'APK (32-bit)', url: 'https://github.com/phoenixSaket/photocraft-android-releases/raw/main/PhotoCraft-32bit.apk', size: '72 MB' },
        ],
        steps: [
          'Choose the 64-bit APK for most tablets, or the 32-bit one for an older tablet.',
          'Open the downloaded file on the tablet.',
          'If Android asks, allow your browser or file manager to install unknown apps, then tap Install.',
          'Open PhotoCraft. It works offline and needs no login.',
        ],
      },
    ],
  },
  {
    slug: 'lightcraft',
    logo: LOGO + 'lightcraft.png',
    title: 'LightCraft for Android',
    description: 'An unofficial Android tablet port of LightCraft, the open-source photo library and editor by the ArtCraft team. Works offline, with no login.',
    detailedDescription: 'LightCraft is an open-source desktop app for organizing and developing photos, written in Rust by the ArtCraft team. This port runs its engine and interface on Android tablets. The port adds an Android app shell, a bridge to the Android file picker, touch and stylus handling and a photo library stored on the device.',
    link: 'https://github.com/phoenixSaket/lightcraft-android-releases', linkText: 'GitHub', linkIcon: 'open_in_new',
    secondaryLink: { url: 'https://github.com/storytold/lightcraft', text: 'Original project', icon: 'open_in_new' },
    stack: ['Rust', 'Android'],
    isClientProject: false, image: '',
    warning: 'Unofficial port, not made, endorsed or supported by the ArtCraft team. Choosing whole folders is not supported on Android yet.',
    features: [
      'Imports photos through the Android file picker, or from other apps that share them',
      'Keeps its library and settings on the device',
      'Stylus pressure kept separate from finger touch',
      'Optional GPU processing that switches itself off after a crash at start',
      'Works offline, with no login',
    ],
    facts: [
      { label: 'Role', value: 'Android port; the original app is by the ArtCraft team' },
      { label: 'Requires', value: 'Android 10 or newer, 64-bit or 32-bit ARM' },
      { label: 'Latest version', value: '0.24.0' },
      { label: 'License', value: 'MIT or Apache-2.0, like the original' },
    ],
    downloads: [
      {
        platform: 'Android tablets', requires: 'Android 10 or newer', version: '0.24.0',
        files: [
          { label: 'APK (64-bit)', url: 'https://github.com/phoenixSaket/lightcraft-android-releases/raw/main/LightCraft-arm64.apk', size: '42 MB' },
          { label: 'APK (32-bit)', url: 'https://github.com/phoenixSaket/lightcraft-android-releases/raw/main/LightCraft-32bit.apk', size: '40 MB' },
        ],
        steps: [
          'Choose the 64-bit APK for most tablets, or the 32-bit one for an older tablet.',
          'Open the downloaded file on the tablet.',
          'If Android asks, allow your browser or file manager to install unknown apps, then tap Install.',
          'Open LightCraft. It works offline and needs no login.',
        ],
      },
    ],
  },
  {
    slug: 'forgerock-android',
    logo: LOGO + 'android.png',
    title: 'Forgerock Android Integration',
    description: 'Responsible for the system design, architecture and flow creation, execution and maintenance for the whole project to authorize members into the app using credentials, biometrics along with MFA. Received multiple client appreciations.',
    detailedDescription: 'Responsible for the system design, architecture and flow creation, execution and maintenance for the whole project to authorize members into the app using credentials, biometrics along with MFA. Created capacitor plugins and wrote scripts to make the plugin dynamic so that the end user is able to complete authentication and access the application. Received multiple client appreciations.',
    link: '', stack: ['Capacitor', 'Angular'],
    isClientProject: true, image: '', warning: '',
    features: [
      'Members sign in to the app with credentials, biometrics and MFA',
      'Custom Capacitor plugins for the authentication flow',
      'Scripts that make the plugin dynamic so users can complete authentication and access the app',
    ],
    facts: [
      { label: 'Role', value: 'System design, architecture, flow creation, execution and maintenance' },
      { label: 'Type', value: 'Client project, done as an employee' },
    ],
  },
  {
    slug: 'apple-health-kit',
    logo: LOGO + 'health.png',
    title: 'Apple Health Kit',
    description: 'Responsible for the system design, architecture and flow creation, execution and maintenance for the whole project to sync data from iPhone\'s Apple Health app to the client\'s app. Delivered bug-less requirements to the client. Received multiple client appreciations.',
    detailedDescription: 'Responsible for the system design, architecture, flow creation, execution and maintenance of a project that syncs data from the iPhone Health app to the client\'s app. The data is read, formatted into the FHIR clinical format and sent to the backend for storage. Delivered bug-free requirements and received multiple client appreciations.',
    link: '', stack: ['Capacitor', 'Angular'],
    isClientProject: true, image: '', warning: '',
    features: [
      'Syncs data from the iPhone Health app to the client\'s app',
      'Formats the data into the FHIR clinical format',
      'Sends it to the backend for storage',
    ],
    facts: [
      { label: 'Role', value: 'System design, architecture, flow creation, execution and maintenance' },
      { label: 'Type', value: 'Client project, done as an employee' },
    ],
  },
  {
    slug: 'apple-wallet',
    logo: LOGO + 'wallet.png',
    title: 'Apple Wallet',
    description: 'Integration in IOS apps to add the dynamic ID card from the app to iPhone\'s Wallet app. Received multiple client appreciations.',
    detailedDescription: 'Integration in IOS apps to add the dynamic ID card from the app to iPhone\'s Wallet app. Generating the PKPass file bundle and then adding the received bundle file into the iPhones\'s Apple Wallet app. Received multiple client appreciations.',
    link: '', stack: ['Capacitor', 'Angular'],
    isClientProject: true, image: '', warning: '',
    features: [
      'Adds the app\'s dynamic ID card to the iPhone Wallet app',
      'Generates the PKPass file bundle and adds it to Apple Wallet',
    ],
    facts: [
      { label: 'Platform', value: 'iOS' },
      { label: 'Type', value: 'Client project, done as an employee' },
    ],
  },
  {
    slug: 'analyzer',
    logo: LOGO + 'analyzer.png',
    title: 'Analyzer (Advanced Reviews Dashboard)',
    description: 'An advanced analysis full stack PWA for comparative analysis of apps from Google Play/ Apple App Store based on reviews and ratings for the apps which can generate charts, word cloud. Sentiment word clouds, add/ compare/ delete any app that is available on Google Play/ App Store.',
    detailedDescription: 'An advanced analysis full stack PWA for comparative analysis of apps from Google Play/ Apple App Store based on reviews and ratings for the apps which can generate charts, word cloud. Sentiment word clouds, add/ compare/ delete any app that is available on Google Play/ App Store. App enables easy comparison between your app and competitors and helps in analyzing positive and negative thoughts for your apps given by end users.',
    link: 'https://github.com/phoenixSaket/analyzer', linkText: 'GitHub', linkIcon: 'code',
    secondaryLink: { url: 'https://phoenixsaket.github.io/analyzer/', text: 'Live demo', icon: 'open_in_new' },
    stack: ['Angular', 'NodeJS', 'Express'],
    isClientProject: false, image: IMG + 'analyzer-home.png', warning: '',
    gallery: [IMG + 'analyzer-home-mobile.png', IMG + 'analyzer-add-app-search.png', IMG + 'analyzer-apps-actions.png', IMG + 'analyzer-apps-mobile.png', IMG + 'analyzer.png'],
    features: [
      'Add, compare and delete any app from Google Play or the Apple App Store',
      'Charts of ratings and reviews',
      'Word clouds and sentiment word clouds from reviews',
      'Review filters and sentiment-based review lists',
      'AI-generated review summaries and a chat about an app\'s reviews, served by the backend',
      'Installable as a PWA',
    ],
    facts: [
      { label: 'Frontend', value: 'Angular 14 with Angular Material, ApexCharts and Chart.js' },
      { label: 'Backend', value: 'Node.js and Express' },
      { label: 'Type', value: 'Progressive web app' },
    ],
  },
  {
    slug: 'reviews-dashboard',
    logo: LOGO + 'reviews.png',
    title: 'Reviews Dashboard',
    description: 'An analysis full stack web app for comparative analysis of apps from Google Play/ Apple App Store based on reviews and ratings for the apps which can generate charts, word cloud. Sentiment word clouds, add/ compare/ delete any app that is available on Google Play/ App Store.',
    detailedDescription: 'An analysis full stack web app for comparative analysis of apps from Google Play/ Apple App Store based on reviews and ratings for the apps which can generate charts, word cloud. Sentiment word clouds, add/ compare/ delete any app that is available on Google Play/ App Store. Android app APK/ IOS Source Code available to download on the website. The website enables easy comparison between your app and competitors and helps in analyzing positive and negative thoughts for your apps given by end users.',
    link: 'https://github.com/phoenixSaket/reviews', linkText: 'GitHub', linkIcon: 'code',
    secondaryLink: { url: 'https://phoenixsaket.github.io/reviews/', text: 'Live demo', icon: 'open_in_new' },
    stack: ['Angular', 'NodeJS', 'Express'],
    isClientProject: false, image: IMG + 'reviews-welcome.png', warning: '',
    gallery: [IMG + 'reviews-add-app.png', IMG + 'reviews-add-app-mobile.png', IMG + 'reviews-compare.png', IMG + 'reviews-settings.png', IMG + 'reviews.png'],
    features: [
      'Dashboard of ratings for the iOS and Android apps added',
      'Add any app from Google Play or the Apple App Store',
      'Word clouds from each app\'s reviews',
      'Ratings from 1 to 5 stars, with filters by rating, year, version and keyword, and sorting by version, rating and date',
      'Compare up to three apps (two on mobile)',
      'A pop-up shows the reviews added since the last visit',
    ],
    facts: [
      { label: 'iOS data', value: 'Apple App Store Connect APIs' },
      { label: 'Android data', value: 'Scraped from Google Play' },
      { label: 'Frontend', value: 'Angular 14 with Angular Material, ApexCharts and Chart.js' },
      { label: 'Backend', value: 'Node.js and Express' },
    ],
    downloads: [
      {
        platform: 'Android', requires: 'Android 5 or newer', version: '1.0.0',
        files: [
          { label: 'APK', url: 'https://github.com/phoenixSaket/reviews/raw/main/src/assets/apps/reviews-dashboard.apk', size: '5.9 MB' },
        ],
        steps: [
          'Open the downloaded file on the phone or tablet.',
          'If Android asks, allow your browser or file manager to install unknown apps, then tap Install.',
          'Open Review Dashboard. It shows the web app, so it needs an internet connection.',
        ],
      },
    ],
  },
  {
    slug: 'viva-farms',
    title: 'Viva Farms',
    description: 'An UI-only website for a client\'s website for their farmhouse with personally designed UI and animations.',
    detailedDescription: 'A UI-only website for a client\'s farmhouse, built with Angular with a custom-designed interface and animations.',
    link: 'https://github.com/phoenixSaket/farmhouse', linkText: 'GitHub', linkIcon: 'code',
    secondaryLink: { url: 'https://phoenixsaket.github.io/farmhouse/', text: 'Live demo', icon: 'open_in_new' },
    stack: ['Angular'],
    isClientProject: false, image: IMG + 'viva-landing.png', warning: '',
    gallery: [IMG + 'viva-hero-mobile.png', IMG + 'viva-welcome.png', IMG + 'viva-gallery.png', IMG + 'viva-offers.png', IMG + 'viva-contact.png'],
    features: [
      'Landing section, welcome slides and a photo gallery carousel',
      'Offer cards with prices',
      'Guest feedback cards',
      'Getting around and transportation, and terms and conditions sections',
      'Contact form sent through EmailJS',
    ],
    facts: [
      { label: 'Built with', value: 'Angular 13' },
      { label: 'Type', value: 'UI-only website' },
    ],
  },
  {
    slug: 'notes-keeper',
    title: 'Notes Keeper',
    description: 'An UI-only notes keeper web app with a custom UI and animations with notes creation and management created for gaining more experience in Angular',
    detailedDescription: 'A UI-only notes web app built with Angular, with a custom interface and animations for creating and managing notes. Built to gain more Angular experience.',
    link: 'https://github.com/phoenixSaket/notes', linkText: 'GitHub', linkIcon: 'code',
    secondaryLink: { url: 'https://phoenixsaket.github.io/notes/', text: 'Live demo', icon: 'open_in_new' },
    stack: ['Angular'],
    isClientProject: false, image: IMG + 'notes-login.png', warning: '',
    gallery: [IMG + 'notes-guest.png'],
    features: [
      'Custom interface and animations',
      'Login, create-account and guest login screens',
      'Notes page with a sidebar for search, add, notes, labels, tasks and colours',
    ],
    facts: [
      { label: 'Built with', value: 'Angular 14' },
      { label: 'Type', value: 'UI-only web app' },
      { label: 'Data', value: 'Stored in the browser (localStorage)' },
    ],
  },
];

/** Every image for a project, cover first. */
export function projectImages(project: Project): string[] {
  return [project.image, ...(project.gallery ?? [])].filter(Boolean);
}

export function findProject(slug: string | null): Project | undefined {
  return PROJECTS.find(p => p.slug === slug);
}
