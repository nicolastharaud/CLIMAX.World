---
name: file-upload
description: Use this skill when a user mentions an uploaded or attached file (including a logo, image, document, audio, video, or reference zip); read before using or copying it into the app.
---

# File upload

Files the user uploads in chat are delivered to the read-only `/uploads/` folder. They are NOT part of the app's git repo until you copy them in.
If the app needs to use one of these files you should copy it to `/frontend/assets/` and reference it from there.
How to use each type:

- Images (png/jpg/gif/webp): read for visual reference where applicable.
- Audio (wav/mp3): treat as an opaque asset — not readable.
- Video (mp4/webm/mov/ogv): treat as an opaque asset — not readable.
- PDFs: typically design/spec/context.
- Text/markdown: typically design/context.

Only copy a file into the repo when the app actually needs it as an asset — otherwise just read it for context.
To use a file as an app asset, follow the pattern for its type:

- Images: Create an /frontend/assets.d.ts file declaring `declare module "*.png"` (and other extensions) so TypeScript accepts image imports, copy asset files from /uploads/ into /frontend/assets/ using copy_file, then import them directly in components with import myImage from "../../assets/my-image.png" and reference via src={myImage}.
- PDFs: Copy the PDF into /frontend/assets/, import it as a Vite URL string, declare `*.pdf` in assets.d.ts, add react-pdf and pdfjs-dist to package.json, point pdfjs.GlobalWorkerOptions.workerSrc at the bundled worker via a ?url import, then pass the URL to react-pdf's <Document> and render each page with <Page>.
- Videos: Copy the video file from /uploads/ into /frontend/assets/, declare an ambient module in /frontend/assets.d.ts (e.g. `declare module "*.mov" { const src: string; export default src }`), import the file in your component to get a Vite-resolved URL string, and pass it to a native <video src={...} controls /> element.
- Audio: To play a static audio asset, copy it from `/uploads/` into `/frontend/assets/`, add a `declare module "*.mp3"` (and any other needed extensions) in `/frontend/assets.d.ts`, import the file by path in your component, then instantiate `new Audio(importedSrc)` and call `.play()` at the point you want the sound triggered.

## Reference zips

When the user attaches a zip, its text files are available under `/uploads/references/<name>/`. Extraction skips images and other binaries. Read the extracted files before answering. Use the user's request to decide which structure, styling, or logic to borrow. Keep your app changes in the app's own files.
