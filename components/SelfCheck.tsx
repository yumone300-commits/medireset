"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { scoreBand, selfCheckQuestions } from "@/lib/content";
import { track } from "@/lib/track";

/** 개인정보 입력 없이 결과를 확인하는 병원 마케팅 자가진단 (10문항 × 0~10점) */
export default function SelfCheck({ compact = false }: { compact?: boolean }) {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(selfCheckQuestions.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const answered = answers.filter((a) => a !== null).length;
  const total = useMemo(() => answers.reduce<number>((s, a) => s + (a ?? 0), 0), [answers]);
  const band = scoreBand(total);
  const done = answered === selfCheckQuestions.length;

  const set = (i: number, v: number) => setAnswers((prev) => prev.map((a, k) => (k === i ? v : a)));

  return (
    <div>
      <ol className="border-t border-charcoal">
        {selfCheckQuestions.map((q, i) => {
          const v = answers[i];
          return (
            <li key={q} className="grid gap-4 border-b border-line py-6 md:grid-cols-[56px_1fr_minmax(330px,420px)] md:items-center md:gap-8">
              <span className="font-en text-[15px] font-bold text-red">{String(i + 1).padStart(2, "0")}</span>
              <p id={`q${i}`} className="text-[17px] font-semibold leading-[1.5] text-charcoal">{q}</p>
              <div>
                <div role="radiogroup" aria-labelledby={`q${i}`} className="grid grid-cols-11 border border-line">
                  {Array.from({ length: 11 }, (_, n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={v === n}
                      aria-label={`${n}점`}
                      onClick={() => set(i, n)}
                      className={`h-10 border-l border-line font-en text-[14px] font-semibold first:border-l-0 transition-colors ${v === n ? "bg-red text-white" : v !== null && n < v ? "bg-red/10 text-charcoal" : "bg-white text-mute hover:bg-paper"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between text-[12px] text-mute"><span>전혀 아니다</span><span>매우 그렇다</span></div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-mute">응답 {answered} / {selfCheckQuestions.length} 문항 {!done && "· 모든 문항에 응답하면 결과를 확인할 수 있습니다."}</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => { setAnswers(Array(selfCheckQuestions.length).fill(null)); setShowResult(false); }} className="inline-flex h-[52px] items-center gap-2 border border-line px-5 text-[15px] font-semibold text-ink hover:border-charcoal">
            <RotateCcw className="size-4" aria-hidden /> 다시하기
          </button>
          <button type="button" disabled={!done} onClick={() => { setShowResult(true); track("selfcheck_complete", { score: total }); }} className="arrow-move inline-flex h-[52px] items-center gap-3 bg-charcoal px-6 text-[15px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:bg-line disabled:text-mute">
            결과 확인하기 <ArrowRight className="size-[18px]" aria-hidden />
          </button>
        </div>
      </div>

      {showResult && done && (
        <div role="status" aria-live="polite" className="mt-12 grid gap-px border border-charcoal bg-charcoal md:grid-cols-[minmax(240px,0.6fr)_1fr]">
          <div className="bg-charcoal p-8 text-white md:p-10">
            <p className="eyebrow text-white/60">YOUR SCORE</p>
            <p className="mt-3 font-en text-[88px] font-extrabold leading-none tracking-[-0.05em]">{total}<span className="text-[28px] text-white/50"> / 100</span></p>
            <div className="mt-6 h-[3px] w-full bg-white/15"><div className="h-full bg-red" style={{ width: `${total}%` }} /></div>
          </div>
          <div className="bg-white p-8 md:p-10">
            <p className="text-[14px] font-semibold text-red">진단 결과</p>
            <h3 className="mt-2 text-[28px] font-bold">{band.label}</h3>
            <p className="mt-4 text-[16px] leading-[1.8] text-ink">{band.desc}</p>
            {!compact && (
              <ul className="mt-5 grid gap-1 text-[14px] text-mute sm:grid-cols-2">
                {answers.map((a, i) => ({ a: a ?? 0, q: selfCheckQuestions[i] })).filter((x) => x.a <= 4).slice(0, 4).map((x) => (
                  <li key={x.q} className="flex gap-2"><span className="text-red">●</span>보완 필요: {x.q}</li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact?topic=selfcheck&score=${total}`} onClick={() => track("cta_click", { location: "selfcheck_result" })} className="arrow-move inline-flex h-[52px] items-center gap-3 bg-red px-6 text-[15px] font-semibold text-white hover:bg-red-dark">
                상세 진단 상담 신청 <ArrowRight className="size-[18px]" aria-hidden />
              </Link>
            </div>
            <p className="mt-6 text-[12px] leading-[1.7] text-mute">※ 본 결과는 메디리셋 자체 체크리스트에 따른 참고용 평가이며, 병원의 실제 마케팅 성과나 경쟁력을 보장하거나 확정하는 것이 아닙니다. 입력한 응답은 저장되지 않습니다.</p>
          </div>
        </div>
      )}
    </div>
  );
}
