import { FormEvent, useEffect, useState } from 'react';
import {
  Film,
  Lock,
  MessageCircle,
  Play,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_VIDEOS,
  VideoShowcaseItem,
  buildWhatsAppLink,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface VideoSectionProps {
  limit?: number;
  allowManagement?: boolean;
  adminToken?: string | null;
  onOpenCoordinator?: () => void;
  onViewAllVideos?: () => void;
}

export function VideoSection({
  limit,
  allowManagement = false,
  adminToken = null,
  onOpenCoordinator,
  onViewAllVideos,
}: VideoSectionProps) {
  const [videos, setVideos] = useState<VideoShowcaseItem[]>(DEFAULT_VIDEOS);
  const [activeVideo, setActiveVideo] = useState<VideoShowcaseItem | null>(null);
  const [cmsOpen, setCmsOpen] = useState(false);

  // CMS Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Wedding Decoration');
  const [newYoutubeUrl, setNewYoutubeUrl] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [uploadedObjectUrl, setUploadedObjectUrl] = useState<string | null>(null);
  const [cmsError, setCmsError] = useState<string | null>(null);
  const [savingVideo, setSavingVideo] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/videos')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.videos)) return;
        if (data.videos.length > 0) {
          setVideos([...data.videos, ...DEFAULT_VIDEOS]);
        }
      })
      .catch(() => {
        // fallback gracefully to default sample showcase videos
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeVideo && !cmsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
        setCmsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, cmsOpen]);

  const visibleVideos = limit ? videos.slice(0, limit) : videos;

  const handleOpenCms = () => {
    if (!adminToken && onOpenCoordinator) {
      onOpenCoordinator();
      return;
    }
    setCmsOpen(true);
  };

  const handleAddVideo = async (e: FormEvent) => {
    e.preventDefault();
    setCmsError(null);

    if (!newTitle.trim()) {
      setCmsError('Please enter a video title.');
      return;
    }

    if (uploadedObjectUrl && !newYoutubeUrl.trim()) {
      const localItem: VideoShowcaseItem = {
        id: `local-vid-${Date.now()}`,
        title: newTitle.trim(),
        category: newCategory,
        durationLabel: 'Uploaded Preview',
        thumbnail: DEFAULT_VIDEOS[0].thumbnail,
        description:
          newDescription.trim() ||
          'Local video preview added during this session.',
        uploadedVideoUrl: uploadedObjectUrl,
        isPlaceholder: false,
      };
      setVideos((prev) => [localItem, ...prev]);
      setNewTitle('');
      setNewDescription('');
      setUploadedObjectUrl(null);
      setCmsOpen(false);
      return;
    }

    if (!newYoutubeUrl.trim()) {
      setCmsError('Please enter a YouTube video URL or choose a local video file.');
      return;
    }

    if (!adminToken) {
      setCmsError('Please sign in via Coordinator Desk first.');
      return;
    }

    setSavingVideo(true);
    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          category: newCategory,
          youtubeUrl: newYoutubeUrl.trim(),
          description: newDescription.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.video) {
        setCmsError(data.error || 'Could not save YouTube video.');
        return;
      }
      setVideos((prev) => [data.video, ...prev]);
      setNewTitle('');
      setNewYoutubeUrl('');
      setNewDescription('');
      setCmsOpen(false);
    } catch {
      setCmsError('Unable to reach server.');
    } finally {
      setSavingVideo(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (id.startsWith('local-vid-')) {
      setVideos((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    if (!adminToken) return;
    try {
      const res = await fetch(`/api/videos/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.ok) {
        setVideos((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore error
    }
  };

  return (
    <div>
      {allowManagement && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE2D2] pb-5">
          <p className="text-sm text-[#252020]/75">
            Showing sample celebration previews and saved showcase videos. Coordinators can sign in
            to add or remove YouTube highlights.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleOpenCms}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#541B2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase transition-colors hover:bg-[#3B101C]"
            >
              {adminToken ? (
                <Plus className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
              )}
              <span>
                {adminToken ? 'Add YouTube / Upload Video' : 'Coordinator Sign In to Add Video'}
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((video) => (
          <article
            key={video.id}
            className="group flex flex-col overflow-hidden rounded-sm border border-[#EDE2D2] bg-[#FFF9F0]"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              className="relative aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
              aria-label={`Play ${video.title}`}
            >
              <SafeImage
                src={video.thumbnail}
                alt={video.title}
                loading="lazy"
                fallbackTitle={video.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#252020]/35 transition-colors duration-300 group-hover:bg-[#252020]/50">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#FFF9F0]/60 bg-[#541B2B]/90 text-[#C9A45C] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#541B2B]/80">
                  <span>
                    {video.category} <span aria-hidden="true">·</span> {video.durationLabel}
                  </span>
                  {allowManagement && !video.isPlaceholder && adminToken && (
                    <button
                      type="button"
                      onClick={() => handleDeleteVideo(video.id)}
                      aria-label={`Remove ${video.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#252020]/60 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#252020]">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#252020]/75">
                  {video.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {onViewAllVideos && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onViewAllVideos}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#541B2B] px-7 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0]"
          >
            View All Celebration Videos
          </button>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252020]/95 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#1B1717] text-[#FFF9F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#FFF9F0]">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-[#C9A45C]">
                  {activeVideo.category} · {activeVideo.durationLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#FFF9F0] hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {activeVideo.youtubeUrl ? (
                <iframe
                  src={activeVideo.youtubeUrl}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : activeVideo.uploadedVideoUrl ? (
                <video
                  src={activeVideo.uploadedVideoUrl}
                  controls
                  autoPlay
                  className="h-full w-full"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                  <SafeImage
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    loading="eager"
                    className="animate-hero-zoom absolute inset-0 h-full w-full object-cover opacity-40"
                  />
                  <div className="relative z-10 max-w-lg rounded-sm border border-[#C9A45C]/40 bg-[#252020]/85 p-6 backdrop-blur-sm">
                    <Film className="mx-auto h-8 w-8 text-[#C9A45C]" aria-hidden="true" />
                    <p className="mt-3 font-display text-2xl font-semibold text-[#FFF9F0]">
                      Sample Showcase Placeholder
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#EDE2D2]/85">
                      {activeVideo.description} Genuine client event reels can be added anytime via
                      Coordinator Desk or requested directly on WhatsApp.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={buildWhatsAppLink(
                          `Assalam-o-Alaikum! Please share recent video setups similar to "${activeVideo.title}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#111B21]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Request Setup Reel on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin CMS Video Modal */}
      {cmsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add Video to Showcase"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252020]/80 p-4 backdrop-blur-sm"
          onClick={() => setCmsOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#EDE2D2] bg-[#FFF9F0] p-6 text-[#252020] shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EDE2D2] pb-4">
              <h3 className="font-display text-2xl font-semibold text-[#541B2B]">
                Add Event Video
              </h3>
              <button
                type="button"
                onClick={() => setCmsOpen(false)}
                aria-label="Close video manager"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#252020] hover:bg-[#EDE2D2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="mt-5 space-y-4">
              <div>
                <label htmlFor="vid-title" className="block text-xs font-semibold text-[#252020]">
                  Video Title *
                </label>
                <input
                  id="vid-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Walima Stage Reveal at Shahrah-e-Faisal"
                  className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2 text-sm focus:border-[#541B2B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="vid-cat" className="block text-xs font-semibold text-[#252020]">
                  Event Category
                </label>
                <select
                  id="vid-cat"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2 text-sm focus:border-[#541B2B] focus:outline-none"
                >
                  <option>Wedding Decoration</option>
                  <option>Mehndi Highlights</option>
                  <option>Walima Stage Showcase</option>
                  <option>Catering Presentation</option>
                  <option>Event Transformation</option>
                  <option>Behind the Scenes</option>
                </select>
              </div>

              <div>
                <label htmlFor="vid-yt" className="block text-xs font-semibold text-[#252020]">
                  YouTube Video URL (Saved to PostgreSQL)
                </label>
                <input
                  id="vid-yt"
                  type="url"
                  value={newYoutubeUrl}
                  onChange={(e) => setNewYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2 text-sm focus:border-[#541B2B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="vid-file" className="block text-xs font-semibold text-[#252020]">
                  Or Preview Local Video File (Session Only)
                </label>
                <label
                  htmlFor="vid-file"
                  className="mt-1.5 flex cursor-pointer items-center gap-2 rounded-sm border border-dashed border-[#C9A45C] bg-white px-4 py-3 text-xs text-[#252020]/80 hover:bg-[#EDE2D2]/30"
                >
                  <Upload className="h-4 w-4 text-[#541B2B]" aria-hidden="true" />
                  <span>
                    {uploadedObjectUrl ? 'Video file selected and ready' : 'Choose video file'}
                  </span>
                  <input
                    id="vid-file"
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setUploadedObjectUrl(URL.createObjectURL(file));
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <label htmlFor="vid-desc" className="block text-xs font-semibold text-[#252020]">
                  Short Description
                </label>
                <textarea
                  id="vid-desc"
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Brief description of the stage, florals, or catering setup..."
                  className="mt-1.5 w-full rounded-sm border border-[#EDE2D2] bg-white px-3.5 py-2 text-sm focus:border-[#541B2B] focus:outline-none"
                />
              </div>

              {cmsError && <p className="text-xs text-red-700">{cmsError}</p>}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCmsOpen(false)}
                  className="min-h-[42px] rounded-sm px-4 py-2 text-xs font-medium text-[#252020]/75 hover:bg-[#EDE2D2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingVideo}
                  className="min-h-[42px] rounded-sm bg-[#541B2B] px-5 py-2 text-xs font-semibold tracking-wider text-[#FFF9F0] uppercase hover:bg-[#3B101C] disabled:opacity-60"
                >
                  {savingVideo ? 'Saving...' : 'Save Video'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
