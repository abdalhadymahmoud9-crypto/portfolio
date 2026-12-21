import React from 'react';
import ChessLoader from '@/components/ChessLoader';
import { translator, type Lang } from '@/lib/i18n';

export default function Play({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
<section className="section" id="play">
      <div className="container">
        <div className="sec-head"><p className="eyebrow">{t("تحدَّ الموقع","Challenge the site")}</p>
        <h2 className="section-heading">{t("العب شطرنج ضدّ الموقع","Play chess against the site")}</h2>
        <p className="section-lead">{t("الخصم هو Stockfish بأقصى قوته، بلا مستوى سهل، والمباراة بخمس دقايق لكل لاعب. لو غلبته وكسبت المباراة تاخد","The opponent is Stockfish at full strength, no easy mode, five minutes per player. Beat it and win the game and you get")} <strong>{t("خصم 25% على خدماتي","25% off my services")}</strong>{t(". محدّش بيكسبه كتير، بس جرّب.",". Almost nobody beats it, but try.")}</p></div>
        <div className="play-wrap">
          <div className="play-board-col">
            <div className="pg-board-box">
              <div id="pg-board" className="pg-board" dir="ltr" role="group" aria-label={t("رقعة الشطرنج","Chess board")}></div>
              <div id="pg-start" className="pg-start">
                <p className="pg-start-t">{t("اختار لونك وابدأ","Pick your colour and start")}</p>
                <div className="pg-start-btns">
                  <button type="button" className="pg-btn pg-btn-main" data-color="w">{t("أبيض (تبدأ أنت)","White (you start)")}</button>
                  <button type="button" className="pg-btn" data-color="b">{t("أسود","Black")}</button>
                </div>
                <p className="pg-hint">{t("المحرك (حوالي 7 ميجابايت) بيتحمّل مرة واحدة فقط لما تضغط ابدأ، مش مع فتح الموقع.","The engine (about 7 MB) downloads once, only when you press start, not when the page opens.")}</p>
              </div>
              <div id="pg-over" className="pg-over" hidden></div>
            </div>
          </div>
          <aside className="play-side">
            <div className="pg-clocks" id="pg-clocks" aria-label={t("ساعة المباراة","Match clock")}>
              <div className="pg-clock" id="pg-clock-me"><span className="pg-clock-l">{t("أنت","You")}</span><span className="pg-clock-t" id="pg-time-me">05:00</span></div>
              <div className="pg-clock" id="pg-clock-op"><span className="pg-clock-l">{t("المحرك","Engine")}</span><span className="pg-clock-t" id="pg-time-op">05:00</span></div>
            </div>
            <div className="pg-status" id="pg-status" role="status" aria-live="polite">{t("جاهز لما تكون جاهز.","Ready when you are.")}</div>
            <ol className="pg-moves" id="pg-moves" dir="ltr" aria-label={t("النقلات","Moves")}></ol>
            <div className="pg-actions">
              <button type="button" className="pg-btn" id="pg-resign" disabled>{t("استسلام","Resign")}</button>
              <button type="button" className="pg-btn" id="pg-new" disabled>{t("لعبة جديدة","New game")}</button>
            </div>
            <p className="pg-hint">{t("الفائز بيتواصل معايا من قسم التواصل تحت، والخصم 25% بيتطبق على خدماتي.","Winners reach me through the contact section below, and the 25% discount applies to my services.")}</p>
          </aside>
        </div>
      </div>
    </section>
      <ChessLoader />
    </>
  );
}
