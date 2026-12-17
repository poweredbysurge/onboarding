# ADR 0010: One page for "how to add your job photos"

Date: 2026-12-17
Status: Accepted

## Context

Mario approved a one minute vertical explainer video (Dec 17) showing clients how to add job photos to their shared Google Drive Media folder. Three HQ touchpoints should point to it: the welcome email (ONB-06), the README in each new client's Media folder (ONB-01) and the homework reminder (ONB-12/17).

## Decision

- `/photos` on this site hosts the video and the same steps in writing. HQ links here, never to the video file, so a new cut is a change in this repo only.
- Link format: `/photos?c=<slug>&company=<Business name>&f=<Media folder id>`. `f` turns on an "Open your folder" button; anything that is not a plain Drive id is ignored.
- The video is `VIDEO.src` in `src/lib/photos-page.js` (a file in `public/video/`), or `PHOTOS_VIDEO_URL` on Vercel when it is a full https:// address. With neither, the page shows the written steps only.
- Folder rule (Mario, Dec 17): Media > the service > a folder named for the street only (Oak St). No town folder, no house number, no homeowner name.

## Consequences

- The final cut Mario approved on Dec 17 (57.5s, 1080x1920, voiceover, captions) is `public/video/upload-job-photos.mp4`, poster `upload-job-photos.jpg`. Source: the "client-photo-upload-video" project files.
- Computers get a landscape cut (1920x1080, same voiceover, Mario Dec 17): `public/video/upload-job-photos-wide.mp4`, shown from the md breakpoint up; phones get the portrait file. Both have controls and sound, never muted autoplay.
- Swapping the video is replacing that file (same name) or changing `VIDEO.src`. Nothing in HQ changes.
