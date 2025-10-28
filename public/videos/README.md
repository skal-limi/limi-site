# Video Assets for StickyVideoSection

## Required Video Files

Place your background video files in this directory. Each StickyVideoSection can use different videos:

**Example naming convention:**
- `section1-video.mp4` / `section1-video.webm` - First section videos
- `section2-video.mp4` / `section2-video.webm` - Second section videos
- `background-video.mp4` / `background-video.webm` - Default fallback videos

**Or use any custom names** - just pass the correct paths via props to the component.

## Video Specifications

### Recommended Settings:
- **Resolution**: 1920x1080 (Full HD) or higher
- **Duration**: 10-30 seconds (will loop automatically)
- **Format**: MP4 (H.264) and WebM (VP9)
- **Audio**: None required (video will be muted)
- **File Size**: Keep under 10MB for optimal loading

### Encoding Tips:
- Use a high-quality, cinematic video
- Ensure the video looks good when darkened (due to overlay)
- Consider using nature, abstract, or technology-themed content
- Avoid videos with important text or details that might be obscured

## Example Video Sources:
- Stock video websites (Pexels, Unsplash, Pixabay)
- Custom recorded content
- AI-generated video content

## Fallback:
If no video files are provided, the component will show a gradient background as fallback.
