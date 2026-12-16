import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type GalleryPhoto = {
  src: string;
  alt: string;
  title: string;
};

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % photos.length,
    );
  };

  return (
    <>
      <div className="space-y-4">
        <GalleryButton
          photo={photos[0]}
          onClick={() => setSelectedIndex(0)}
          className="aspect-4/3"
          eager
        />
        <div className="grid grid-cols-2 gap-4">
          {photos.slice(1).map((photo, index) => (
            <GalleryButton
              key={photo.src}
              photo={photo}
              onClick={() => setSelectedIndex(index + 1)}
              className="aspect-4/3"
            />
          ))}
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Expand className="h-4 w-4 text-gold" aria-hidden="true" />
          Select a photo to enlarge and browse the gallery.
        </p>
      </div>

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent
          className="w-[calc(100%-2rem)] max-w-6xl gap-3 border-primary-foreground/20 bg-primary p-3 text-primary-foreground sm:rounded-xl"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              showPrevious();
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              showNext();
            }
          }}
        >
          {selectedPhoto && selectedIndex !== null && (
            <>
              <div className="px-2 pb-1 pt-2 pr-10">
                <DialogTitle>{selectedPhoto.title}</DialogTitle>
                <DialogDescription className="mt-1 text-primary-foreground/70">
                  Photo {selectedIndex + 1} of {photos.length}. Use the arrows or arrow keys to browse.
                </DialogDescription>
              </div>

              <div className="relative flex min-h-0 items-center justify-center overflow-hidden rounded-lg bg-primary-foreground/5">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[65vh] w-full object-contain"
                />
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary/90 text-primary-foreground shadow-lg transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary/90 text-primary-foreground shadow-lg transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 px-1 pb-1" aria-label="Choose a photo">
                {photos.map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`View ${photo.title}`}
                    aria-pressed={selectedIndex === index}
                    className={cn(
                      "overflow-hidden rounded-md border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                      selectedIndex === index
                        ? "border-gold"
                        : "border-transparent opacity-60 hover:opacity-100",
                    )}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      className="aspect-16/9 w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function GalleryButton({
  photo,
  onClick,
  className,
  eager = false,
}: {
  photo: GalleryPhoto | undefined;
  onClick: () => void;
  className: string;
  eager?: boolean;
}) {
  if (!photo) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Enlarge ${photo.title}`}
      className={cn(
        "group relative block w-full overflow-hidden rounded-xl text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className,
      )}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={1024}
        height={768}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/15" />
      <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-background/95 px-3 py-2 text-sm font-semibold text-primary shadow-md">
        <Expand className="h-4 w-4" aria-hidden="true" />
        Enlarge
      </span>
    </button>
  );
}
