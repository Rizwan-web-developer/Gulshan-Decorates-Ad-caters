import { PageBanner } from '../components/PageBanner';
import { VideoSection } from '../components/VideoSection';

interface VideosPageProps {
  adminToken: string | null;
  onOpenCoordinator: () => void;
}

export function VideosPage({ adminToken, onOpenCoordinator }: VideosPageProps) {
  return (
    <div>
      <PageBanner
        kicker="Video Showcase"
        title="Experience the Celebrations"
        subtitle="Explore stage reveals, Mehndi highlights, Walima setups, catering presentations, and behind-the-scenes arrangements. Coordinators can sign in to manage YouTube links."
      />

      <section className="bg-[#FFF9F0] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoSection
            allowManagement={true}
            adminToken={adminToken}
            onOpenCoordinator={onOpenCoordinator}
          />
        </div>
      </section>
    </div>
  );
}
