"use client";

import { useEffect, useState } from "react";
import { renderSeo, seoDefaults, validSeo, variables, type SeoPath, type SeoText } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

type Entry = SeoText & { version: string };

export default function SeoEditor() {
  const [path, setPath] = useState<SeoPath>("/");
  const [draft, setDraft] = useState<Entry>();
  const [saved, setSaved] = useState<Entry>();
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const url = "/api/admin/settings/seo?path=" + encodeURIComponent(path);
  const dirty = draft?.title !== saved?.title || draft?.description !== saved?.description;

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!validSeo(data)) throw new Error();
        if (!controller.signal.aborted) {
          setDraft(data as Entry);
          setSaved(data as Entry);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setMessage("설정을 불러오지 못했습니다. 로그인과 설정 권한을 확인해 주세요.");
      });
    return () => controller.abort();
  }, [url]);

  async function save() {
    if (!draft || !validSeo(draft)) return;
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (response.status === 409) {
        setMessage("다른 사용자가 먼저 저장했습니다. 수정한 문구를 복사한 뒤 새로고침해 주세요.");
        return;
      }
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!validSeo(result)) throw new Error();
      setSaved(result as Entry);
      setDraft(result as Entry);
      setMessage("저장했습니다. 검색 결과에 반영되기까지 시간이 걸릴 수 있습니다.");
    } catch {
      setMessage("저장하지 못했습니다. 로그인과 설정 권한을 확인하고 다시 시도해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-800 shadow-sm">
      <h2 className="text-lg font-bold">검색 제목과 설명 (SEO)</h2>
      <label className="block font-semibold">
        페이지
        <select
          className="mt-2 block w-full rounded-xl border border-slate-300 p-3 sm:max-w-sm"
          disabled={saving}
          value={path}
          onChange={(event) => {
            if (dirty && !confirm("저장하지 않은 변경을 버리고 페이지를 바꿀까요?")) return;
            setPath(event.target.value as SeoPath);
            setDraft(undefined);
            setSaved(undefined);
            setMessage("");
          }}
        >
          {Object.entries(seoDefaults).map(([key, item]) => (
            <option key={key} value={key}>{item.name} · {key}</option>
          ))}
        </select>
      </label>
      {draft ? (
        <fieldset disabled={saving} className="min-w-0 space-y-4">
          {(["title", "description"] as const).map((field) => (
            <label key={field} className="block font-semibold">
              {field === "title" ? "검색 제목" : "검색 설명"}
              <span className="ml-2 font-normal text-slate-500">{renderSeo(draft[field]).length}자</span>
              <textarea
                rows={field === "title" ? 2 : 4}
                maxLength={field === "title" ? 120 : 500}
                className="mt-2 block w-full rounded-xl border border-slate-300 p-3 font-normal leading-6"
                value={draft[field]}
                onChange={(event) => {
                  setDraft({ ...draft, [field]: event.target.value });
                  setMessage("");
                }}
              />
            </label>
          ))}
          <details className="text-slate-600">
            <summary className="cursor-pointer font-semibold text-blue-700">가격과 일정 자동 연동 방법</summary>
            <p className="my-2">아래 중괄호 문구를 그대로 복사해 넣으면 예약 상품이 변경될 때 함께 바뀝니다. 직접 입력한 숫자는 고정됩니다.</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {Object.entries(variables).map(([key, value]) => <li key={key}><code>{`{${key}}`}</code> → {value}</li>)}
            </ul>
          </details>
          <div className="space-y-1 break-words rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">검색 결과 미리보기</p>
            <a href={path} target="_blank" rel="noopener noreferrer">{siteUrl}{path}</a>
            <p className="text-lg text-blue-800">{renderSeo(draft.title)}</p>
            <p>{renderSeo(draft.description)}</p>
          </div>
          {!validSeo(draft) && <p role="alert">제목과 설명을 모두 입력하고 HTML 태그나 잘못된 중괄호를 제거해 주세요.</p>}
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={!dirty || !validSeo(draft)} onClick={save}
              className="rounded-xl bg-blue-700 px-5 py-3 font-bold text-white disabled:opacity-50">
              {saving ? "저장 중…" : "저장 및 적용"}
            </button>
            <button type="button" className="rounded-xl border border-slate-300 px-4 py-3"
              onClick={() => {
                setDraft({ ...seoDefaults[path], version: draft.version });
                setMessage("기본 문구를 불러왔습니다. 저장 및 적용을 누르면 공개됩니다.");
              }}>기본 문구 불러오기</button>
            {dirty && <button type="button" onClick={() => { setDraft(saved); setMessage(""); }}>변경 취소</button>}
          </div>
        </fieldset>
      ) : !message && <p>불러오는 중…</p>}
      <p role="status" className="font-semibold text-slate-700">{message}</p>
    </section>
  );
}
