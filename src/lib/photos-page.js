// The "how to add your job photos" page (/photos). Linked from HQ's welcome email (ONB-06), the
// README in each client's Media folder (ONB-01) and HQ's homework reminder (ONB-12/17).
//
// The video lives here, not in those emails, so it can be swapped without touching them.
// To put a new cut live: drop the file in public/video/ and change VIDEO.src below (or set
// PHOTOS_VIDEO_URL on Vercel to any https:// video file). An empty src shows the written steps only.

export const VIDEO = {
  src: '/video/upload-job-photos.mp4', // portrait 1080x1920, shown on phones
  poster: '/video/upload-job-photos.jpg',
  wideSrc: '/video/upload-job-photos-wide.mp4', // landscape 1920x1080, shown on computers (Mario, Dec 17)
  widePoster: '/video/upload-job-photos-wide.jpg',
  minutes: 1,
};

/** The video to show: the env override when it is a full https:// address, else VIDEO.src. */
export function videoSrc(env = process.env.PHOTOS_VIDEO_URL) {
  const v = (env || '').trim();
  if (/^https:\/\/\S+$/i.test(v)) return v;
  return VIDEO.src;
}

/** The written steps, the same order as the video (Mario, Dec 17: one folder per job, street name only). */
export const STEPS = [
  { title: 'Get the Google Drive app and sign in', text: 'Free on the App Store and Google Play. Sign in with the email we shared your folder with.' },
  { title: 'Tap Shared, then your company folder', text: 'Shared is at the bottom of the app. Your folder has your company name on it.' },
  { title: 'Open Media, then the service you did', text: 'For example Media, then Roof Replacement.' },
  { title: 'Make a new folder named for the street only', text: 'Tap +, then Folder. Type the street, like "Oak St". No house number, no town, no homeowner name.' },
  { title: 'Upload the photos and videos from that job', text: 'Open the new folder, tap +, then Upload, then Photos and videos. Pick everything from the job and tap Upload.' },
  { title: 'Check they are all there', text: 'Wait for the upload to finish. If you can see them in the folder, we have them.' },
];

export const RULES = ['One folder per job', 'Street name only', 'Photos and videos', 'Before, during and after'];

/** The landscape cut for wide screens. Off when PHOTOS_VIDEO_URL overrides the video, so both always match. */
export function wideSrc(env = process.env.PHOTOS_VIDEO_URL) {
  return videoSrc(env) === VIDEO.src ? VIDEO.wideSrc : '';
}

/** A Drive folder id from ?f=. Anything that is not a plain Drive id is ignored. */
export function folderLink(id) {
  const v = (id || '').trim();
  return /^[A-Za-z0-9_-]{10,100}$/.test(v) ? `https://drive.google.com/drive/folders/${v}` : '';
}
