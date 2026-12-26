"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Waves,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { naverReviewUrl } from "@/data/reviews";
import SectionHeading from "./SectionHeading";

type Review = {
  id: string;
  userId: string;
  program: string;
  comment: string;
  images: string[];
  isVisible: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

type ImageViewerState = {
  reviewId: string;
  userId: string;
  program: string;
  comment: string;
  images: string[];
  currentIndex: number;
};

const INITIAL_HOME_REVIEW_COUNT = 3;
const HOME_REVIEW_COUNT_STEP = 3;
const LONG_COMMENT_LENGTH = 190;

function ImageViewer({
  viewer,
  onClose,
  onChangeIndex,
}: {
  viewer: ImageViewerState;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}) {
  const currentImage = viewer.images[viewer.currentIndex];

  function goPrevious() {
    if (viewer.images.length <= 1) {
      return;
    }

    if (viewer.currentIndex === 0) {
      onChangeIndex(viewer.images.length - 1);
      return;
    }

    onChangeIndex(viewer.currentIndex - 1);
  }

  function goNext() {
    if (viewer.images.length <= 1) {
      return;
    }

    onChangeIndex((viewer.currentIndex + 1) % viewer.images.length);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        goPrevious();
      }

      if (event.key === "ArrowRight") {
        goNext();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 px-4 py-6 text-white backdrop-blur-md">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="이미지 크게 보기 닫기"
        onClick={onClose}
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-cyan-200">
              {viewer.program}
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              {viewer.currentIndex + 1} / {viewer.images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
            aria-label="이미지 크게 보기 닫기"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-2xl lg:min-h-0">
            <Image
              key={currentImage}
              src={currentImage}
              alt={`${viewer.program} 리뷰 사진 ${viewer.currentIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />

            {viewer.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrevious}
                  className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/75"
                  aria-label="이전 이미지"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/75"
                  aria-label="다음 이미지"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </div>

          <aside className="flex min-h-0 flex-col rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
            <div className="border-b border-white/10 pb-5">
              <p className="text-sm font-semibold text-slate-400">작성자</p>
              <p className="mt-1 text-xl font-black text-white">
                {viewer.userId}
              </p>

              <div className="mt-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100">
                {viewer.program}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto py-5 pr-1">
              <div className="mb-3 flex items-center gap-2 text-cyan-200">
                <Waves className="h-4 w-4" />
                <span className="text-sm font-bold">Review Comment</span>
              </div>

              <p className="whitespace-pre-line text-base leading-8 text-slate-100">
                “{viewer.comment}”
              </p>
            </div>

            {viewer.images.length > 1 && (
              <div className="border-t border-white/10 pt-5">
                <div className="grid grid-cols-4 gap-2">
                  {viewer.images.map((image, imageIndex) => (
                    <button
                      key={`${viewer.reviewId}-thumb-${image}`}
                      type="button"
                      onClick={() => onChangeIndex(imageIndex)}
                      className={`relative h-16 overflow-hidden rounded-xl border transition ${
                        imageIndex === viewer.currentIndex
                          ? "border-cyan-300"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                      aria-label={`${imageIndex + 1}번째 이미지 보기`}
                    >
                      <Image
                        src={image}
                        alt={`${viewer.program} 썸네일 ${imageIndex + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

function ReviewPhotos({
  review,
  onOpenViewer,
}: {
  review: Review;
  onOpenViewer: (viewer: ImageViewerState) => void;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const { images, program, userId, comment } = review;

  function move(direction: 1 | -1) {
    const strip = stripRef.current;

    if (!strip) {
      return;
    }

    const current = Math.round(strip.scrollLeft / strip.clientWidth);
    const next = (current + direction + images.length) % images.length;

    strip.scrollTo({ left: next * strip.clientWidth, behavior: "smooth" });
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="rphoto">
      <div className="strip" ref={stripRef}>
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className="s"
            onClick={() =>
              onOpenViewer({
                reviewId: review.id,
                userId,
                program,
                comment,
                images,
                currentIndex: index,
              })
            }
            aria-label={`${userId} 님 후기 사진 ${index + 1} 크게 보기`}
          >
            <Image
              src={image}
              alt={`${program} 리뷰 사진 ${index + 1}`}
              fill
              sizes="(max-width: 1080px) 100vw, 420px"
            />
            {images.length > 1 ? (
              <span className="cnt">
                {index + 1} / {images.length}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            className="arr p"
            onClick={() => move(-1)}
            aria-label="이전 리뷰 사진"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arr n"
            onClick={() => move(1)}
            aria-label="다음 리뷰 사진"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      ) : null}
    </div>
  );
}

function ReviewComment({ comment }: { comment: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const isLong = comment.length > LONG_COMMENT_LENGTH;

  return (
    <>
      <blockquote className={isLong && !isOpen ? "rtext clip" : "rtext"}>
        <p>“{comment}”</p>
      </blockquote>
      {isLong ? (
        <button
          type="button"
          className="more"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
        >
          {isOpen ? "접기" : "전체 후기 보기"}
        </button>
      ) : null}
    </>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [viewer, setViewer] = useState<ImageViewerState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleReviewCount, setVisibleReviewCount] = useState(
    INITIAL_HOME_REVIEW_COUNT,
  );

  const homeReviews = useMemo(() => {
    return reviews.slice(0, visibleReviewCount);
  }, [reviews, visibleReviewCount]);

  const hasMoreReviews = visibleReviewCount < reviews.length;

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("/api/reviews", {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok && data.ok) {
          setReviews(data.reviews || []);
        }
      } catch (error) {
        console.error("[HOME_REVIEWS_LOAD_ERROR]", error);
      } finally {
        setIsLoading(false);
      }
    }

    void loadReviews();
  }, []);

  if (!isLoading && homeReviews.length === 0) {
    return null;
  }

  return (
    <>
      <section id="reviews">
        <div className="wrap">
          <div className="hd">
            <div>
              <SectionHeading
                label="Real Review"
                title={
                  <>
                    다녀간 분들이 남겨준
                    <br />
                    성산 바다의 기록
                  </>
                }
              >
                성산스쿠버에서 체험다이빙, 보트다이빙, 스노클링을 경험한
                고객들의 후기를 사진과 함께 소개합니다.
              </SectionHeading>
            </div>
            <Link
              href={naverReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="b3"
            >
              네이버 리뷰 전체보기
            </Link>
          </div>

          <div className="rl" aria-busy={isLoading}>
            {isLoading
              ? [1, 2, 3].map((item) => <div key={item} className="sk" />)
              : homeReviews.map((review) => (
                  <article key={review.id} className="rev">
                    <ReviewPhotos review={review} onOpenViewer={setViewer} />
                    <div className="rb">
                      <div className="rh">
                        <h3>{review.userId}</h3>
                        <span>{review.program}</span>
                      </div>
                      <ReviewComment comment={review.comment} />
                    </div>
                  </article>
                ))}
          </div>

          <div className="end">
            {hasMoreReviews ? (
              <button
                type="button"
                className="b3"
                onClick={() =>
                  setVisibleReviewCount(
                    (current) => current + HOME_REVIEW_COUNT_STEP,
                  )
                }
              >
                리뷰 더보기
              </button>
            ) : null}
            <p>리뷰 이미지는 관리자가 직접 선별하여 등록한 사진입니다.</p>
          </div>
        </div>
      </section>

      {viewer && (
        <ImageViewer
          viewer={viewer}
          onClose={() => setViewer(null)}
          onChangeIndex={(nextIndex) =>
            setViewer((prev) => {
              if (!prev) {
                return prev;
              }

              return {
                ...prev,
                currentIndex: nextIndex,
              };
            })
          }
        />
      )}
    </>
  );
}
