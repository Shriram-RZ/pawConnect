import DomeGallery from "@/components/DomeGallery";

export const metadata = {
  title: 'Gallery - Rogues',
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
        <div style={{ width: '100vw', height: '100vh' }}>
          <DomeGallery />
        </div>
      </main>
  );
}
