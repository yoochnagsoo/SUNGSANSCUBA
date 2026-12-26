"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";

type GalleryImage = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  isVisible: boolean;
  createdAt: string;
  updatedAt: string;
};

type GalleryResponse = {
  ok: boolean;
  images?: GalleryImage[];
  message?: string;
};

// 업로드할 때 붙은 파일명(IMG_0216, gallery-12 등)은 사진 설명으로 보여주지 않습니다.
function getCaption(image: GalleryImage) {
  const title = image.title?.trim() ?? "";

  return /^[\x20-\x7e]*\d[\x20-\x7e]*$/.test(title) ? "" : title;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  const previewImages = useMemo(() => images.slice(0, 9), [images]);

  async function loadGalleryImages() {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/gallery", {
        cache: "no-store",
      });

      const data = (await response.json()) as GalleryResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? "갤러리 이미지를 불러오지 못했습니다.");
      }

      setImages(data.images ?? []);
    } catch (error) {
      console.error("Failed to load gallery preview images:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "갤러리 이미지를 불러오지 못했습니다.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadGalleryImages();
  }, []);

  return (
    <section className="dk" id="gallery">
      <div className="wrap">
        <div className="hd">
          <div>
            <SectionHeading title="성산 바다의 순간들" label="Gallery">
              체험다이빙, 수중 포토, 제주 성산 앞바다의 생생한 장면들을
              갤러리에서 확인해보세요.
            </SectionHeading>
          </div>
          <Link href="/gallery" className="b1">
            전체 갤러리 보기
          </Link>
        </div>

        {isLoading ? (
          <div className="state" role="status">
            갤러리 이미지를 불러오는 중입니다.
          </div>
        ) : message ? (
          <div className="state" role="alert">
            <h3>갤러리를 불러오지 못했습니다</h3>
            <p>{message}</p>
            <button type="button" onClick={loadGalleryImages} className="b1">
              다시 불러오기
            </button>
          </div>
        ) : previewImages.length === 0 ? (
          <div className="state">
            <h3>아직 등록된 갤러리 이미지가 없습니다</h3>
            <p>
              관리자 페이지에서 이미지를 등록하면 메인에 자동으로 표시됩니다.
            </p>
          </div>
        ) : (
          <div className="gg">
            {previewImages.map((image, index) => {
              const caption = getCaption(image);

              return (
                <Link key={image.id} href="/gallery">
                  <Image
                    src={image.imageUrl}
                    alt={caption || `성산스쿠버 갤러리 사진 ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 620px"
                    unoptimized
                  />
                  {caption || image.description ? (
                    <span className="cap">
                      {caption}
                      {image.description ? (
                        <small>{image.description}</small>
                      ) : null}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
