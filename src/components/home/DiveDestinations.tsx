"use client";

import Image from "next/image";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";
import SectionHeading from "./SectionHeading";

type DiveDestinationWaterTemperature = {
  season: string;
  months: string;
  temperature: string;
};

type DiveDestination = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrls: string[];
  depth: string;
  level: string;
  highlights: string[];
  waterTemperatures: DiveDestinationWaterTemperature[];
  sortOrder: number;
  isActive: boolean;
};

function normalizeWaterTemperatures(
  value: unknown
): DiveDestinationWaterTemperature[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const data = item as Record<string, unknown>;

      return {
        season: String(data.season ?? "").trim(),
        months: String(data.months ?? "").trim(),
        temperature: String(data.temperature ?? "").trim(),
      };
    })
    .filter(
      (item): item is DiveDestinationWaterTemperature =>
        !!item && !!item.season && !!item.temperature
    );
}

function normalizeDestination(item: Partial<DiveDestination>): DiveDestination {
  return {
    id: String(item.id ?? ""),
    title: String(item.title ?? ""),
    subtitle: String(item.subtitle ?? ""),
    description: String(item.description ?? ""),
    imageUrls: Array.isArray(item.imageUrls)
      ? item.imageUrls.map(String).filter(Boolean)
      : [],
    depth: String(item.depth ?? ""),
    level: String(item.level ?? ""),
    highlights: Array.isArray(item.highlights)
      ? item.highlights.map(String).filter(Boolean)
      : [],
    waterTemperatures: normalizeWaterTemperatures(item.waterTemperatures),
    sortOrder:
      typeof item.sortOrder === "number"
        ? item.sortOrder
        : Number(item.sortOrder ?? 0),
    isActive: item.isActive !== false,
  };
}

export default function DiveDestinations() {
  const [destinations, setDestinations] = useState<DiveDestination[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadDestinations() {
      try {
        const response = await fetch("/api/dive-destinations", {
          cache: "no-store",
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error("다이빙 포인트 API 오류");
        }

        const rawItems = Array.isArray(data?.destinations)
          ? data.destinations
          : Array.isArray(data)
            ? data
            : [];

        const items = rawItems.map(normalizeDestination);

        if (mounted) {
          setDestinations(items);
        }
      } catch (error) {
        console.error("[DiveDestinations]", error);

        if (mounted) {
          setDestinations([]);
        }
      } finally {
        if (mounted) {
          setIsLoaded(true);
        }
      }
    }

    loadDestinations();

    return () => {
      mounted = false;
    };
  }, []);

  const visibleDestinations = useMemo(() => {
    return [...destinations]
      .filter((item) => item.isActive !== false)
      .sort((a, b) => {
        if (a.sortOrder !== b.sortOrder) {
          return a.sortOrder - b.sortOrder;
        }

        return a.title.localeCompare(b.title);
      });
  }, [destinations]);

  useEffect(() => {
    if (activeIndex >= visibleDestinations.length) {
      setActiveIndex(0);
      setImageIndex(0);
    }
  }, [activeIndex, visibleDestinations.length]);

  const activeDestination =
    visibleDestinations[activeIndex] ?? visibleDestinations[0];

  const activeImages =
    activeDestination?.imageUrls && activeDestination.imageUrls.length > 0
      ? activeDestination.imageUrls
      : [];

  const activeImageUrl = activeImages[imageIndex] ?? activeImages[0];

  const activeWaterTemperatures =
    activeDestination?.waterTemperatures &&
    activeDestination.waterTemperatures.length > 0
      ? activeDestination.waterTemperatures
      : [];

  function selectDestination(index: number) {
    setActiveIndex(index);
    setImageIndex(0);
  }

  function moveImage(direction: "prev" | "next") {
    if (activeImages.length <= 1) {
      return;
    }

    setImageIndex((current) => {
      if (direction === "prev") {
        return (current - 1 + activeImages.length) % activeImages.length;
      }

      return (current + 1) % activeImages.length;
    });
  }

  function openPreview(imageUrl: string) {
    setPreviewImageUrl(imageUrl);
  }

  function closePreview() {
    setPreviewImageUrl(null);
  }

  useEffect(() => {
    if (!previewImageUrl) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPreviewImageUrl(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewImageUrl]);

  function handleTabKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      event.key
    ];

    if (!step) {
      return;
    }

    event.preventDefault();

    const count = visibleDestinations.length;
    const next = (activeIndex + step + count) % count;

    selectDestination(next);
    document.getElementById(`dive-tab-${next}`)?.focus();
  }

  if (isLoaded && !activeDestination) {
    return null;
  }

  return (
    <>
      <section id="destinations">
        <div className="wrap">
          <SectionHeading
            title="제주 성산의 대표 다이빙 포인트"
            label="Jeju Dive Destinations"
          >
            SEONG SAN SCUBA가 안내하는 제주 동부권의 아름다운 바다를
            만나보세요.
          </SectionHeading>

          {!activeDestination ? (
            <div className="sk dsk" aria-busy="true" />
          ) : (
            <>
              <div className="tabs" role="tablist" aria-label="다이빙 포인트">
                {visibleDestinations.map((destination, index) => (
                  <button
                    key={destination.id}
                    id={`dive-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-controls="dive-panel"
                    tabIndex={index === activeIndex ? 0 : -1}
                    onClick={() => selectDestination(index)}
                    onKeyDown={handleTabKeyDown}
                  >
                    {destination.title}
                  </button>
                ))}
              </div>

              <div
                className="panel"
                id="dive-panel"
                role="tabpanel"
                aria-labelledby={`dive-tab-${activeIndex}`}
              >
                <div className="shot">
                  {activeImageUrl ? (
                    <button
                      type="button"
                      className="big"
                      onClick={() => openPreview(activeImageUrl)}
                      aria-label={`${activeDestination.title} 이미지 크게 보기`}
                    >
                      <Image
                        src={activeImageUrl}
                        alt={activeDestination.title}
                        fill
                        sizes="(max-width: 1080px) 100vw, 660px"
                      />
                      <span className="zoomlabel">
                        <Maximize size={16} aria-hidden="true" />
                        이미지 크게 보기
                      </span>
                    </button>
                  ) : (
                    <div className="big state">등록된 이미지가 없습니다</div>
                  )}

                  {activeImages.length > 1 ? (
                    <div className="thumbs">
                      {activeImages.map((imageUrl, index) => (
                        <button
                          key={`${imageUrl}-${index}`}
                          type="button"
                          onClick={() => setImageIndex(index)}
                          aria-label={`${activeDestination.title} 사진 ${index + 1}`}
                          aria-current={index === imageIndex ? "true" : undefined}
                        >
                          <Image src={imageUrl} alt="" fill sizes="68px" />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="info">
                  {activeDestination.subtitle ? (
                    <p className="sub">{activeDestination.subtitle}</p>
                  ) : null}
                  <h3>{activeDestination.title}</h3>
                  {activeDestination.description ? (
                    <p className="desc">{activeDestination.description}</p>
                  ) : null}

                  <dl className="facts">
                    {activeDestination.level ? (
                      <div>
                        <dt>난이도</dt>
                        <dd>{activeDestination.level}</dd>
                      </div>
                    ) : null}
                    {activeDestination.depth ? (
                      <div>
                        <dt>수심</dt>
                        <dd>
                          {activeDestination.depth}
                          {/\d$/.test(activeDestination.depth) ? "m" : ""}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  {activeWaterTemperatures.length > 0 ? (
                    <table className="temps">
                      <caption>계절별 수온</caption>
                      <tbody>
                        {activeWaterTemperatures.map((item, index) => (
                          <tr key={`${item.season}-${index}`}>
                            <th scope="row">
                              {item.season} <small>{item.months}</small>
                            </th>
                            <td>{item.temperature}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : null}

                  {activeDestination.highlights.length > 0 ? (
                    <div className="hl">
                      <h4>Highlights</h4>
                      <ul>
                        {activeDestination.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {previewImageUrl && activeDestination ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4"
          onClick={closePreview}
        >
          <button
            type="button"
            onClick={closePreview}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/20"
            aria-label="이미지 크게 보기 닫기"
          >
            <X className="h-6 w-6" />
          </button>

          {activeImages.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  moveImage("prev");
                  const nextIndex =
                    (imageIndex - 1 + activeImages.length) %
                    activeImages.length;
                  setPreviewImageUrl(activeImages[nextIndex]);
                }}
                className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                aria-label="이전 확대 이미지"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  moveImage("next");
                  const nextIndex = (imageIndex + 1) % activeImages.length;
                  setPreviewImageUrl(activeImages[nextIndex]);
                }}
                className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
                aria-label="다음 확대 이미지"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          ) : null}

          <div
            className="relative h-[82vh] w-full max-w-6xl overflow-hidden rounded-3xl bg-slate-900"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={previewImageUrl}
              alt={`${activeDestination.title} 확대 이미지`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {activeImages.length > 1 ? (
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
              {activeImages.map((imageUrl, index) => (
                <button
                  key={`${imageUrl}-preview-dot-${index}`}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setImageIndex(index);
                    setPreviewImageUrl(imageUrl);
                  }}
                  className={[
                    "h-2.5 rounded-full transition",
                    index === imageIndex
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/45 hover:bg-white/80",
                  ].join(" ")}
                  aria-label={`${index + 1}번째 확대 이미지 보기`}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}