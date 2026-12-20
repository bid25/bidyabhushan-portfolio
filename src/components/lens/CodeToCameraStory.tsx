"use client";

import React, { useEffect, useRef } from "react";

interface CodeToCameraStoryProps {
  onEnterLens?: () => void;
}

const CSS_STYLE = `body{margin:0;background:#FFD93B}
.story{position:relative;height:var(--len,8000px);background:#0F1517}
.stg{position:sticky;top:0;height:100svh;height:100dvh;overflow:hidden;background:#FFD93B;contain:paint layout size}
.cg{position:absolute;left:50%;top:52%;translate:-50% -50%;width:min(860px,92%);display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:64px;gap:14px}
.cl{display:flex;align-items:center;justify-content:center;padding:0 2px}.cl>.a{width:100%}
.afh{position:absolute;left:50%;top:50%}
.afl{position:absolute;left:-4px;top:-30px;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:12px;letter-spacing:2px;white-space:nowrap}
.cp{font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(12px,1.8vw,19px);letter-spacing:3px;background:#0F1517;color:#EDE6D8;border:3px solid #EDE6D8;padding:10px 16px;display:inline-block;box-shadow:6px 6px 0 #C99A55}
.cta{display:inline-flex;align-items:center;min-height:52px;padding:0 28px;background:#C99A55;color:#0F1517;font-family:'IBM Plex Mono',monospace;font-weight:600;letter-spacing:2px;text-decoration:none;border:5px solid #EDE6D8;box-shadow:7px 7px 0 #070B0C;transition:transform .1s,box-shadow .1s}
.cta:hover{transform:translate(-2px,-2px);box-shadow:9px 9px 0 #070B0C}
.cd{transition:transform .1s}.cd:hover{transform:translate(-3px,-3px)}
.home-btn{position:absolute;left:18px;top:18px;z-index:99;background:#EDE6D8;color:#0B3D2E;font-family:'Space Mono',monospace;font-weight:700;font-size:14px;border:4px solid #0B3D2E;box-shadow:5px 5px 0 #0B3D2E;min-height:44px;padding:0 16px;display:inline-flex;align-items:center;text-decoration:none;transition:transform .1s,box-shadow .1s,background-color .1s;cursor:pointer}
.home-btn:hover{background:#FFD93B;color:#0B3D2E;transform:translate(-2px,-2px);box-shadow:7px 7px 0 #0B3D2E}
.skip{position:absolute;right:18px;top:18px;z-index:99;background:#EDE6D8;color:#0B3D2E;font-family:'Space Mono',monospace;font-weight:700;font-size:14px;border:4px solid #0B3D2E;box-shadow:5px 5px 0 #0B3D2E;min-height:44px;padding:0 16px;display:inline-flex;align-items:center;text-decoration:none;transition:transform .1s,box-shadow .1s,background-color .1s;cursor:pointer}
.skip:hover{background:#FF5C8A;color:#0B3D2E;transform:translate(-2px,-2px);box-shadow:7px 7px 0 #0B3D2E}
.scroll-cue{position:absolute;left:50%;bottom:12%;translate:-50% 0;z-index:85;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;pointer-events:none}
.scroll-cue-pill{display:inline-flex;align-items:center;gap:10px;background:#0B3D2E;color:#FFD93B;font-family:'Press Start 2P',monospace;font-size:clamp(10px,1.2vw,13px);letter-spacing:1.5px;padding:12px 20px;border:4px solid #0B3D2E;box-shadow:6px 6px 0 #FF5C8A}
.scroll-cue-arrow{display:inline-block;animation:scBounce 1.1s cubic-bezier(.4,0,.2,1) infinite}
.scroll-cue-note{font-family:'Caveat',cursive;font-size:clamp(22px,2.6vw,30px);color:#0B3D2E;font-weight:700}
@keyframes scBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(5px)}}
@keyframes bln{50%{opacity:0}}.bl2{animation:bln 1s steps(1) infinite}
@keyframes gln{0%,90%,100%{text-shadow:8px 8px 0 #FF5C8A}93%{text-shadow:-6px 0 #FF5C8A,6px 0 #0B3D2E}96%{text-shadow:6px 0 #FF5C8A,-6px 0 #0B3D2E}}.gl{animation:gln 3.4s infinite}
.story .a{animation:none!important}
#act-3-stage{display:flex;flex-direction:column;align-items:center;justify-content:center}

/* ── Universal Responsive Rules Across All Aspect Ratios ── */
@media (max-width:768px){
  .story{--len:4400px!important}
  .stg{height:100svh!important;height:100dvh!important}
  .note{display:none}
  .home-btn,.skip{top:12px!important;min-height:38px!important;padding:0 10px!important;font-size:11px!important;border-width:2px!important;box-shadow:3px 3px 0 #0B3D2E!important;z-index:99!important}
  .home-btn{left:12px!important}
  .skip{right:12px!important}
  .scroll-cue{bottom:10%!important;width:90%!important}
  .scroll-cue-pill{font-size:9px!important;padding:10px 14px!important;border-width:3px!important;box-shadow:4px 4px 0 #FF5C8A!important}

  /* Viewfinder HUD Framing */
  .vf-tl{top:56px!important;left:12px!important;width:28px!important;height:28px!important;border-width:4px!important}
  .vf-tr{top:56px!important;right:12px!important;width:28px!important;height:28px!important;border-width:4px!important}
  .vf-bl{bottom:12px!important;left:12px!important;width:28px!important;height:28px!important;border-width:4px!important}
  .vf-br{bottom:12px!important;right:12px!important;width:28px!important;height:28px!important;border-width:4px!important}
  .vf-rec{top:18px!important;left:50%!important;translate:-50% 0!important;font-size:11px!important;letter-spacing:1.5px!important;z-index:95!important}

  /* Act 1 Terminal */
  .term-card{border-width:3px!important;box-shadow:5px 5px 0 #FF5C8A!important;top:60px!important;width:92%!important;max-width:420px!important}
  .term-header{padding:6px 10px!important;font-size:9px!important}
  .term-body{padding:10px 12px!important;font-size:11.5px!important;line-height:1.6!important}
  #stage-404{top:52%!important;width:92%!important}
  .gl-404{font-size:clamp(46px,14vw,80px)!important;text-shadow:4px 4px 0 #FF5C8A!important}
  .act1-handle-note{font-size:clamp(16px,4.5vw,22px)!important;right:5%!important;bottom:10%!important}

  /* Act 2 Grid & Badges */
  .act2-title-wrap{top:62px!important}
  .act2-title{font-size:clamp(28px,8vw,44px)!important;letter-spacing:-0.5px!important}
  .cg{gap:8px!important;grid-auto-rows:56px!important;width:92%!important;max-width:380px!important;top:50%!important}
  .cg .cl span{font-size:10px!important;padding:6px 4px!important;border-width:2px!important;box-shadow:3px 3px 0 #070B0C!important;letter-spacing:0.5px!important;line-height:1.15!important}
  .cg .cl .mv span{font-size:11px!important;padding:6px 6px!important;border-width:3px!important;box-shadow:4px 4px 0 #070B0C!important;line-height:1.2!important}
  .afh{height:56px!important}

  /* Act 2 Photo Reveal Badges */
  .act2-pv-badge{top:58px!important;font-size:11px!important;padding:4px 12px!important;border-width:2px!important;box-shadow:3px 3px 0 #070B0C!important}
  .act2-bnf-badge{left:14px!important;top:96px!important;font-size:10px!important;padding:4px 8px!important;border-width:2px!important}
  .act2-found-wrap{right:14px!important;top:92px!important}
  .act2-found-stamp{font-size:14px!important;padding:3px 10px!important;border-width:3px!important;box-shadow:3px 3px 0 #070B0C!important}
  .hero-fig-card{border-width:4px!important;box-shadow:6px 6px 0 #C99A55!important;width:86%!important;max-width:380px!important;top:48%!important}
  .act2-filmstrip{top:72%!important;border-top-width:2px!important;border-bottom-width:2px!important}
  .story-caption{bottom:20px!important}
  .cp{font-size:9.5px!important;letter-spacing:0.6px!important;padding:5px 8px!important;border-width:2px!important;box-shadow:3px 3px 0 #C99A55!important;max-width:86vw!important}

  /* Act 3 Finale Stage */
  #act-3-stage{gap:10px!important;padding:12px 14px!important}
  .act3-camera-svg{width:42px!important;height:32px!important}
  .lens-title{font-size:clamp(44px,12vw,80px)!important;letter-spacing:-2px!important;line-height:0.9!important}
  .lens-subtitle{font-size:9.5px!important;letter-spacing:1.5px!important}
  .social-grid{gap:8px!important;width:100%!important}
  .social-card{border-width:3px!important;box-shadow:4px 4px 0 #C99A55!important;padding:8px 12px!important;min-width:88%!important;max-width:320px!important}
  .social-card .username{font-size:15px!important;margin-top:2px!important}
  .cta{min-height:42px!important;padding:0 20px!important;font-size:11.5px!important;border-width:3px!important;box-shadow:4px 4px 0 #070B0C!important}
}

@media (max-width:768px) and (max-height:680px){
  #act-3-stage{gap:6px!important;padding:8px 10px!important}
  .act3-camera-svg{width:32px!important;height:24px!important}
  .lens-title{font-size:clamp(36px,10vw,54px)!important}
  .lens-subtitle{font-size:8.5px!important;letter-spacing:1px!important}
  .social-card{padding:6px 10px!important}
  .social-card .username{font-size:13.5px!important}
  .cta{min-height:38px!important;padding:0 16px!important;font-size:11px!important}
  .hero-fig-card{top:46%!important;width:82%!important}
  .act2-filmstrip{top:70%!important}
}

@media (prefers-reduced-motion:reduce){
  .scroll-cue-arrow,.bl2,.gl{animation:none!important}
}
`;

const MARKUP_HTML = `<div class="story"><div class="stg">
<div id="sb-progress" style="position:absolute;top:0;left:0;height:3px;background:#C99A55;z-index:90;width:0%"></div>

<!-- ACT 1: TERMINAL & 404 -->
<div id="act-1-stage" style="position:absolute;inset:0;background:#FFD93B;background-image:radial-gradient(#0B3D2E29 1.6px,transparent 1.6px);background-size:24px 24px">
  <div class="a fo" style="--r:contain 33% contain 38%;position:absolute;inset:0">
    <div class="a bl" style="--r:contain 29% contain 36%;position:absolute;inset:0;--b0:0px;--b1:3px">
      <div class="term-card" style="position:absolute;left:50%;top:9%;translate:-50% 0;width:min(660px,90%);background:#0B3D2E;border:5px solid #0B3D2E;box-shadow:10px 10px 0 #FF5C8A">
        <div class="term-header" style="background:#FFD93B;color:#0B3D2E;font-family:'Press Start 2P',monospace;font-size:10px;padding:10px 14px;display:flex;justify-content:space-between"><span>BN.TERMINAL</span><span>[ _ ][ X ]</span></div>
        <div class="term-body" style="font-family:'Space Mono',monospace;font-size:clamp(12px,1.55vw,17px);line-height:1.9;padding:14px 18px 16px;color:#FFF6C2">
          <div style="color:#FFD93B">~/bn $ whoami<span class="bl2" style="color:#FF5C8A;margin-left:4px">█</span></div>
          <div class="a wr" style="--r:contain 1% contain 5%;color:#FFF6C2">&gt; bid. full-stack, ai/ml, embedded.</div>
          <div class="a wr" style="--r:contain 6% contain 10%;color:#FFD93B">~/bn $ find . -name "the-other-half"</div>
          <div class="a wr" style="--r:contain 11% contain 15%;color:#FF5C8A">&gt; 404: bid_notfound</div>
        </div>
      </div>

      <!-- Opening Scroll Prompt (auto-fades once scrolling passes 4%) -->
      <div id="scroll-cue" class="scroll-cue">
        <div class="scroll-cue-pill">
          <span>SCROLL TO RUN STORY</span>
          <span class="scroll-cue-arrow">↓</span>
        </div>
        <div class="scroll-cue-note">scroll slowly to watch the transition →</div>
      </div>

      <div id="stage-404" style="position:absolute;left:50%;top:46%;translate:-50% 0;text-align:center;width:92%">
        <div class="a pp" style="--r:contain 17% contain 20%;">
          <div class="gl gl-404" style="font-family:'Press Start 2P',monospace;font-size:clamp(64px,17vw,190px);line-height:1;color:#0B3D2E;text-shadow:8px 8px 0 #FF5C8A">404</div>
        </div>
        <div class="a wr" style="--r:contain 20% contain 23%;">
          <div style="font-family:'Press Start 2P',monospace;font-size:clamp(11px,1.9vw,20px);color:#0B3D2E;margin-top:18px;letter-spacing:2px">BID NOT FOUND</div>
        </div>
      </div>

      <div class="a fi" style="--r:contain 23% contain 26%;position:absolute;right:6%;bottom:12%">
        <div class="act1-handle-note" style="font-family:'Caveat',cursive;font-size:clamp(22px,3vw,34px);color:#0B3D2E;rotate:-4deg;border-bottom:3px dashed #0B3D2E">(yes, that’s also my handle.)</div>
      </div>
    </div>
  </div>
</div>

<!-- ACT 2 & ACT 3 DARK CHAMBER -->
<div class="a wp" style="--r:contain 31% contain 38%;position:absolute;inset:0;overflow:hidden">
  <div style="position:absolute;inset:0;background:#0F1517;background-image:linear-gradient(#EDE6D80f 2px,transparent 2px),linear-gradient(90deg,#EDE6D80f 2px,transparent 2px);background-size:80px 80px"></div>

  <div id="act-2-stage" style="position:absolute;inset:0">
    <!-- ACT 2A: UNFOCUSED -> FOCUSED GRID (strictly hidden after 70%) -->
    <div id="act-2a-grid" style="position:absolute;inset:0">
      <div class="a fi act2-title-wrap" style="--r:contain 39% contain 42%;position:absolute;left:0;right:0;top:8%">
        <div class="a fo" style="--r:contain 65% contain 69%;text-align:center">
          <div class="act2-title" style="font-family:'Archivo Black',sans-serif;font-size:clamp(34px,7vw,84px);line-height:1;color:#EDE6D8;letter-spacing:-1px;white-space:nowrap">
            <div class="a unc" style="--r:contain 59% contain 63%;display:inline-block;overflow:hidden;vertical-align:bottom;color:#C99A55">UN</div>FOCUSED.
          </div>
        </div>
      </div>

      <div class="a fo" style="--r:contain 65% contain 69%;position:absolute;inset:0">
        <div class="cg">
          <div class="cl"><div class="a fi" style="--r:contain 40.0% contain 43.0%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">FULL-STACK</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 40.6% contain 43.6%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">AI/ML</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 41.2% contain 44.2%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">EMBEDDED</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 41.8% contain 44.8%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">DRONES</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 42.4% contain 45.4%;"><div class="a mv" style="--r:contain 58% contain 60%;--s0:1;--s1:1.1"><span style="display:block;font-family:'Archivo Black',sans-serif;font-size:clamp(14px,2vw,24px);text-align:center;background:#C99A55;color:#0F1517;border:4px solid #EDE6D8;padding:10px 12px;box-shadow:6px 6px 0 #070B0C">PHOTO + VIDEO</span></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 43.0% contain 46.0%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">LINUX</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 43.6% contain 46.6%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">APPS</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 44.2% contain 47.2%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">REVERSE ENG.</span></div></div></div></div>
          <div class="cl"><div class="a fi" style="--r:contain 44.8% contain 47.8%;"><div class="a dim" style="--r:contain 52% contain 60%;--o1:.4"><div class="a bl" style="--r:contain 47% contain 53%;--b0:0px;--b1:2px"><span style="display:block;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.45vw,16px);letter-spacing:1px;text-align:center;line-height:1.25;background:#1F4A4F;color:#EDE6D8;border:3px solid #EDE6D8;padding:8px 10px;box-shadow:5px 5px 0 #070B0C">HARDWARE</span></div></div></div></div>
          <div class="a fi afh" style="--r:contain 47% contain 48%;width:31%;height:76px;translate:-50% -50%;z-index:3"><div class="a afc" style="--r:contain 56% contain 60%;position:absolute;inset:0"><i style="position:absolute;inset:0;border:4px solid #EDE6D8"></i><i style="position:absolute;inset:46% 46%;background:#EDE6D8"></i><div class="a fo" style="--r:contain 58% contain 59%;"><b class="afl" style="color:#EDE6D8">AF-C</b></div><div class="a fi" style="--r:contain 59% contain 60%;"><b class="afl" style="color:#C99A55;background:#0F1517">AF-S ● LOCK</b></div></div></div>
        </div>
      </div>

      <div class="a fi" style="--r:contain 44% contain 48%;position:absolute;left:5%;bottom:18%"><div class="a fo" style="--r:contain 52% contain 55%;"><div class="note" style="font-family:'Caveat',cursive;font-size:clamp(22px,3vw,32px);color:#C99A55;rotate:-5deg">me, mid-thought</div></div></div>
    </div>

    <div class="a fl" style="--r:contain 59% contain 63%;position:absolute;inset:0;background:#EDE6D8;pointer-events:none"></div>

    <!-- ACT 2B: PHOTO REVEAL & FILMSTRIP (strictly 68% to 94%) -->
    <div id="act-2b-reveal" style="position:absolute;inset:0">
      <div class="a fo" style="--r:contain 90% contain 94%;position:absolute;inset:0">
        <div class="a fi" style="--r:contain 68% contain 70%;position:absolute;inset:0"><div class="act2-pv-badge" style="position:absolute;left:50%;top:7%;translate:-50% 0;font-family:'Archivo Black',sans-serif;font-size:clamp(14px,2vw,24px);background:#C99A55;color:#0F1517;border:4px solid #EDE6D8;padding:8px 18px;box-shadow:6px 6px 0 #070B0C;white-space:nowrap">PHOTO + VIDEO</div></div>
        <div class="a fi" style="--r:contain 69% contain 71%;position:absolute;inset:0"><div class="a bl" style="--r:contain 69% contain 75%;position:absolute;inset:0;--b0:8px;--b1:0px;--br0:.5;--br1:1"><div class="hero-fig-card" style="position:absolute;left:50%;top:44%;translate:-50% -50%;width:min(620px,84%);aspect-ratio:3/2;border:6px solid #EDE6D8;box-shadow:12px 12px 0 #C99A55;background:#0F1517;position:relative;overflow:hidden"><img src="/images/lens/storyboard/hero.png" alt="Featured sharp frame" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block" /><div style="position:absolute;left:-6px;bottom:-6px;background:#C99A55;color:#0F1517;padding:6px 14px;font-size:12px;font-family:'IBM Plex Mono',monospace;font-weight:600;box-shadow:3px 3px 0 #070B0C;z-index:2">FIG. 01</div></div></div></div>
        <div class="a fi" style="--r:contain 74% contain 76%;position:absolute;inset:0"><div class="act2-bnf-badge" style="position:absolute;left:5%;top:14%;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(12px,1.5vw,16px);background:#0F1517;color:#EDE6D8;border:3px solid #EDE6D8;padding:7px 12px;display:flex;gap:10px;align-items:center"><span style="position:relative;opacity:.8">bid_notfound<div class="a sx" style="--r:contain 76% contain 79%;position:absolute;left:0;right:0;top:50%;height:3px;background:#FF5C8A;transform-origin:left"></div></span><span style="color:#C99A55">→ found.</span></div></div>
        <div class="act2-found-wrap" style="position:absolute;right:5%;top:13%"><div class="a fi" style="--r:contain 77% contain 78%;"><div class="a pp" style="--r:contain 77% contain 79%;"><div class="act2-found-stamp" style="font-family:'Archivo Black',sans-serif;font-size:clamp(18px,3vw,34px);color:#0F1517;background:#C99A55;border:5px solid #0F1517;padding:6px 16px;rotate:6deg;box-shadow:6px 6px 0 #070B0C">FOUND.</div></div></div></div>
        <div class="a fi" style="--r:contain 78% contain 81%;position:absolute;inset:0;pointer-events:none"><div class="act2-filmstrip" style="position:absolute;left:0;right:0;top:74%;overflow:hidden;background:#070B0C;border-top:3px solid #EDE6D8;border-bottom:3px solid #EDE6D8"><div style="height:10px;background-image:linear-gradient(90deg,#EDE6D8 0 14px,transparent 14px 28px);background-size:28px 10px"></div><div class="a mv" style="--r:contain 78% contain 92%;--x0:20%;--x1:-70%"><div style="display:flex;width:max-content;padding:6px 0"><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-01.jpg" alt="Frame 01" style="width:100%;height:100%;object-fit:cover;object-position:center 65%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[01]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-02.jpg" alt="Frame 02" style="width:100%;height:100%;object-fit:cover;object-position:22% center;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[02]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-03.jpg" alt="Frame 03" style="width:100%;height:100%;object-fit:cover;object-position:center 28%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[03]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-04.jpg" alt="Frame 04" style="width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[04]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-05.jpg" alt="Frame 05" style="width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[05]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-06.jpg" alt="Frame 06" style="width:100%;height:100%;object-fit:cover;object-position:center 55%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[06]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-07.jpg" alt="Frame 07" style="width:100%;height:100%;object-fit:cover;object-position:center 38%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[07]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-08.jpg" alt="Frame 08" style="width:100%;height:100%;object-fit:cover;object-position:center 55%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[08]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-09.jpg" alt="Frame 09" style="width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[09]</span></div><div style="flex:0 0 clamp(96px,13vw,150px);height:clamp(52px,7vw,76px);margin:0 8px;border:3px solid #EDE6D8;display:flex;align-items:center;justify-content:center;background:#0F1517;position:relative;overflow:hidden;box-sizing:border-box"><img src="/images/lens/storyboard/frame-10.jpg" alt="Frame 10" style="width:100%;height:100%;object-fit:cover;object-position:30% 15%;display:block" /><span style="position:absolute;right:3px;bottom:3px;background:rgba(15,21,23,0.85);color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:10px;padding:1px 4px;border:1px solid #EDE6D8;line-height:1">[10]</span></div></div></div><div style="height:10px;background-image:linear-gradient(90deg,#EDE6D8 0 14px,transparent 14px 28px);background-size:28px 10px"></div></div></div>
      </div>
    </div>

    <div id="caption-1" class="story-caption" style="position:absolute;left:0;right:0;bottom:4%;text-align:center;padding:0 12px"><div class="a fo" style="--r:contain 52% contain 55%;"><div class="a wr" style="--r:contain 41% contain 47%;"><div class="cp">TOO MANY THINGS IN FRAME.</div></div></div></div>
    <div id="caption-2" class="story-caption" style="position:absolute;left:0;right:0;bottom:4%;text-align:center;padding:0 12px"><div class="a fo" style="--r:contain 68% contain 70%;"><div class="a wr" style="--r:contain 60% contain 66%;"><div class="cp">ONE OF THEM WAS ALWAYS SHARP.</div></div></div></div>
    <div id="caption-3" class="story-caption" style="position:absolute;left:0;right:0;bottom:4%;text-align:center;padding:0 12px"><div class="a fo" style="--r:contain 90% contain 93%;"><div class="a wr" style="--r:contain 76% contain 82%;"><div class="cp">FOUND IT. THROUGH A LENS.</div></div></div></div>
  </div>

  <!-- ACT 3: LENS FINALE -->
  <div id="act-3-stage" class="a vi" style="--r:contain 92% contain 95%;position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center">
    <svg class="act3-camera-svg" aria-hidden="true" width="72" height="54" viewBox="0 0 16 12" style="shape-rendering:crispEdges"><rect x="1" y="3" width="14" height="8" fill="#C99A55"></rect><rect x="5" y="1" width="6" height="2" fill="#C99A55"></rect><rect x="6" y="5" width="4" height="4" fill="#C99A55"></rect><rect x="2" y="4" width="1" height="1" fill="#C99A55"></rect></svg>
    <div class="a pp" style="--r:contain 93% contain 96%;"><div class="lens-title" style="font-family:'Archivo Black',sans-serif;font-size:clamp(72px,17vw,190px);line-height:.9;color:#EDE6D8;letter-spacing:-3px">LENS</div></div>
    <div class="a wr" style="--r:contain 95% contain 98%;"><div class="lens-subtitle" style="font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:clamp(11px,1.6vw,16px);letter-spacing:3px;color:#C99A55">SHOT &amp; EDITED BY BIDYA BHUSHAN NANDA</div></div>
    <div class="social-grid" style="display:flex;flex-wrap:wrap;gap:22px;justify-content:center;width:min(780px,100%)"><div class="a fi" style="--r:contain 96% contain 99%;"><a class="cd social-card" href="https://instagram.com/unfocused.nerd" target="_blank" rel="noopener" style="display:block;text-decoration:none;background:#EDE6D8;color:#0F1517;border:5px solid #0F1517;box-shadow:9px 9px 0 #C99A55;padding:16px 20px;min-width:min(260px,80%);text-align:left"><span style="display:inline-block;background:#1F4A4F;color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:11px;letter-spacing:2px;padding:3px 8px">PHOTO + VIDEO</span><div class="username" style="font-family:'Archivo Black',sans-serif;font-size:clamp(20px,2.4vw,28px);margin-top:8px;overflow-wrap:anywhere">@unfocused.nerd</div></a></div><div class="a fi" style="--r:contain 97% contain 100%;"><a class="cd social-card" href="https://instagram.com/bid_notfound" target="_blank" rel="noopener" style="display:block;text-decoration:none;background:#EDE6D8;color:#0F1517;border:5px solid #0F1517;box-shadow:9px 9px 0 #C99A55;padding:16px 20px;min-width:min(260px,80%);text-align:left"><span style="display:inline-block;background:#1F4A4F;color:#EDE6D8;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:11px;letter-spacing:2px;padding:3px 8px">ENQUIRIES + BLOG</span><div class="username" style="font-family:'Archivo Black',sans-serif;font-size:clamp(20px,2.4vw,28px);margin-top:8px;overflow-wrap:anywhere">@bid_notfound</div></a></div></div>
    <div class="a fi" style="--r:contain 98% contain 100%;"><a class="cta" href="#">ENTER THE LENS →</a></div>
  </div>

  <!-- VIEWFINDER HUD -->
  <div id="act-2-hud" style="position:absolute;inset:0;pointer-events:none">
    <div class="a fo" style="--r:contain 90% contain 94%;position:absolute;inset:0;pointer-events:none">
      <div class="a fi" style="--r:contain 39% contain 42%;position:absolute;inset:0;pointer-events:none">
        <i class="vf-tl" style="position:absolute;left:18px;top:18px;width:40px;height:40px;border-top:6px solid #EDE6D8;border-left:6px solid #EDE6D8"></i>
        <i class="vf-tr" style="position:absolute;right:18px;top:18px;width:40px;height:40px;border-top:6px solid #EDE6D8;border-right:6px solid #EDE6D8"></i>
        <i class="vf-bl" style="position:absolute;left:18px;bottom:18px;width:40px;height:40px;border-bottom:6px solid #EDE6D8;border-left:6px solid #EDE6D8"></i>
        <i class="vf-br" style="position:absolute;right:18px;bottom:18px;width:40px;height:40px;border-bottom:6px solid #EDE6D8;border-right:6px solid #EDE6D8"></i>
        <div class="vf-rec" style="position:absolute;left:72px;top:26px;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:13px;letter-spacing:2px;color:#EDE6D8"><span class="bl2" style="color:#FF5C8A">●</span> REC</div>
      </div>
    </div>
    <div class="a fo" style="--r:contain 40% contain 44%;position:absolute;inset:0;pointer-events:none">
      <div class="a ed" style="--r:contain 31% contain 38%;position:absolute;top:0;bottom:0;width:38px;background-color:#070B0C;background-image:linear-gradient(to bottom,#EDE6D8 0 22px,transparent 22px 44px);background-size:14px 44px;background-repeat:repeat-y;background-position:center"></div>
    </div>
  </div>
</div>

<!-- PERSISTENT CONTROLS -->
<a class="home-btn" href="/" title="Return to Software Engineering Home">← DEV HOME</a>
<a class="skip" href="#">SKIP →</a>
</div></div>`;

const AF_WAYPOINTS: Array<[number, number]> = [
  [16, 15],
  [84, 50],
  [16, 85],
  [84, 15],
  [50, 85],
  [16, 50],
  [50, 50],
];

type AnimKind =
  | "fi"
  | "fo"
  | "dim"
  | "vi"
  | "wr"
  | "bl"
  | "mv"
  | "pp"
  | "sx"
  | "wp"
  | "ed"
  | "fl"
  | "afc"
  | "unc"
  | "afh";

interface ParsedAnim {
  el: HTMLElement;
  kind: AnimKind;
  start: number;
  end: number;
  o1: number;
  b0: number;
  b1: number;
  br0: number;
  br1: number;
  x0: number;
  x1: number;
  xUnit: string;
  s0: number;
  s1: number;
}

function parseVarNum(style: string, name: string, fallback: number): number {
  const m = style.match(new RegExp(`${name}:\\s*([-\\d.]+)`));
  return m ? parseFloat(m[1]) : fallback;
}

function parseVarWithUnit(style: string, name: string): { val: number; unit: string } {
  const m = style.match(new RegExp(`${name}:\\s*([-\\d.]+)(%|px)?`));
  if (!m) return { val: 0, unit: "px" };
  return { val: parseFloat(m[1]), unit: m[2] || "px" };
}

export function CodeToCameraStory({ onEnterLens }: CodeToCameraStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const storyEl = container.querySelector(".story") as HTMLElement | null;
    const act1 = container.querySelector("#act-1-stage") as HTMLElement | null;
    const act2 = container.querySelector("#act-2-stage") as HTMLElement | null;
    const act2a = container.querySelector("#act-2a-grid") as HTMLElement | null;
    const act2b = container.querySelector("#act-2b-reveal") as HTMLElement | null;
    const act2Hud = container.querySelector("#act-2-hud") as HTMLElement | null;
    const act3 = container.querySelector("#act-3-stage") as HTMLElement | null;
    const el404 = container.querySelector("#stage-404") as HTMLElement | null;
    const cap1 = container.querySelector("#caption-1") as HTMLElement | null;
    const cap2 = container.querySelector("#caption-2") as HTMLElement | null;
    const cap3 = container.querySelector("#caption-3") as HTMLElement | null;
    const scrollCue = container.querySelector("#scroll-cue") as HTMLElement | null;
    const pb = container.querySelector("#sb-progress") as HTMLElement | null;

    // Parse all scroll-driven nodes once; direct JS interpolation guarantees
    // deterministic rendering on Safari/Chrome/Firefox even during fast trackpad flicks.
    const kinds: AnimKind[] = [
      "afh",
      "fi",
      "fo",
      "dim",
      "vi",
      "wr",
      "bl",
      "mv",
      "pp",
      "sx",
      "wp",
      "ed",
      "fl",
      "afc",
      "unc",
    ];

    const anims: ParsedAnim[] = Array.from(container.querySelectorAll(".a")).map((node) => {
      const el = node as HTMLElement;
      const style = el.getAttribute("style") || "";
      const classes = el.className.split(/\s+/);
      const kind = kinds.find((k) => classes.includes(k)) || "fi";
      const rMatch = style.match(/--r:\s*contain\s*([\d.]+)%\s*contain\s*([\d.]+)%/);
      const start = rMatch ? parseFloat(rMatch[1]) / 100 : 0;
      const end = rMatch ? parseFloat(rMatch[2]) / 100 : 1;
      const x0Obj = parseVarWithUnit(style, "--x0");
      const x1Obj = parseVarWithUnit(style, "--x1");

      return {
        el,
        kind,
        start,
        end,
        o1: parseVarNum(style, "--o1", 0.4),
        b0: parseVarNum(style, "--b0", 0),
        b1: parseVarNum(style, "--b1", 0),
        br0: parseVarNum(style, "--br0", 1),
        br1: parseVarNum(style, "--br1", 1),
        x0: x0Obj.val,
        x1: x1Obj.val,
        xUnit: x0Obj.unit || x1Obj.unit || "px",
        s0: parseVarNum(style, "--s0", 1),
        s1: parseVarNum(style, "--s1", 1),
      };
    });

    const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

    const renderAtProgress = (progress: number) => {
      if (pb) pb.style.width = `${(progress * 100).toFixed(1)}%`;

      // Opening scroll cue fades smoothly by 4%
      if (scrollCue) {
        const cueOpacity = clamp01(1 - progress / 0.04);
        scrollCue.style.opacity = cueOpacity.toFixed(3);
        scrollCue.style.display = cueOpacity <= 0.01 ? "none" : "flex";
      }

      // Strict mutually exclusive stage guards so layers can NEVER ghost/overlap on fast scroll
      if (act1) act1.style.display = progress > 0.38 ? "none" : "";
      if (el404) el404.style.display = progress >= 0.16 && progress <= 0.38 ? "" : "none";
      if (act2) act2.style.display = progress < 0.31 || progress > 0.94 ? "none" : "";
      if (act2a) act2a.style.display = progress >= 0.38 && progress <= 0.695 ? "" : "none";
      if (act2b) act2b.style.display = progress >= 0.68 && progress <= 0.94 ? "" : "none";
      if (act2Hud) act2Hud.style.display = progress < 0.31 || progress > 0.94 ? "none" : "";

      if (cap1) cap1.style.display = progress >= 0.39 && progress <= 0.56 ? "" : "none";
      if (cap2) cap2.style.display = progress >= 0.58 && progress <= 0.705 ? "" : "none";
      if (cap3) cap3.style.display = progress >= 0.75 && progress <= 0.93 ? "" : "none";

      if (act3) act3.style.display = progress < 0.91 ? "none" : "flex";

      for (let i = 0; i < anims.length; i++) {
        const item = anims[i];
        const span = item.end - item.start;
        const p = span > 0 ? clamp01((progress - item.start) / span) : progress >= item.start ? 1 : 0;
        const s = item.el.style;

        switch (item.kind) {
          case "fi":
            s.opacity = p.toFixed(3);
            break;
          case "fo":
            s.opacity = (1 - p).toFixed(3);
            break;
          case "dim":
            s.opacity = (1 + (item.o1 - 1) * p).toFixed(3);
            break;
          case "vi":
            s.opacity = p.toFixed(3);
            s.visibility = p > 0.01 ? "visible" : "hidden";
            break;
          case "wr":
            s.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
            break;
          case "wp":
            s.clipPath = `inset(0 0 0 ${((1 - p) * 100).toFixed(2)}%)`;
            break;
          case "bl": {
            const b = item.b0 + (item.b1 - item.b0) * p;
            const br = item.br0 + (item.br1 - item.br0) * p;
            s.filter =
              b < 0.05 && Math.abs(br - 1) < 0.01
                ? "none"
                : `blur(${b.toFixed(2)}px) brightness(${br.toFixed(3)})`;
            break;
          }
          case "mv": {
            const x = item.x0 + (item.x1 - item.x0) * p;
            const sc = item.s0 + (item.s1 - item.s0) * p;
            s.transform = `translate3d(${x.toFixed(2)}${item.xUnit}, 0, 0) scale(${sc.toFixed(3)})`;
            break;
          }
          case "pp":
            s.opacity = p.toFixed(3);
            s.transform = `scale(${(2.4 - 1.4 * p).toFixed(3)})`;
            break;
          case "sx":
            s.transform = `scaleX(${p.toFixed(3)})`;
            break;
          case "ed":
            s.left = `${((1 - p) * 100).toFixed(2)}%`;
            break;
          case "fl": {
            const peak = p < 0.5 ? p * 2 * 0.9 : (1 - p) * 2 * 0.9;
            s.opacity = clamp01(peak).toFixed(3);
            break;
          }
          case "afc":
            s.transform = `scale(${(1.15 - 0.21 * p).toFixed(3)})`;
            s.opacity = (0.8 + 0.2 * p).toFixed(3);
            break;
          case "unc":
            s.maxWidth = `${((1 - p) * 2.2).toFixed(3)}em`;
            s.opacity = (1 - p).toFixed(3);
            break;
          case "afh": {
            const pFi = clamp01((progress - 0.47) / 0.01);
            const pAf = clamp01((progress - 0.48) / 0.1);
            const stepIdx = Math.min(
              AF_WAYPOINTS.length - 1,
              Math.floor(pAf * AF_WAYPOINTS.length)
            );
            const [lx, ly] = AF_WAYPOINTS[stepIdx];
            s.opacity = pFi.toFixed(3);
            s.left = `${lx}%`;
            s.top = `${ly}%`;
            break;
          }
        }
      }
    };

    const computeProgress = () => {
      if (!storyEl) return 0;
      const rect = storyEl.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      return clamp01(-rect.top / total);
    };

    let rafPending = false;
    const syncNow = () => {
      rafPending = false;
      renderAtProgress(computeProgress());
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(syncNow);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button") as HTMLElement | null;
      if (!target) return;

      if (
        target.classList.contains("cta") ||
        target.id === "enter-btn" ||
        target.textContent?.includes("ENTER THE LENS")
      ) {
        e.preventDefault();
        onEnterLens?.();
      } else if (
        target.classList.contains("skip") ||
        target.id === "skip-btn" ||
        target.textContent?.includes("SKIP")
      ) {
        e.preventDefault();
        onEnterLens?.();
      } else if (
        target.classList.contains("home-btn") ||
        target.textContent?.includes("DEV HOME")
      ) {
        window.location.href = "/";
      }
    };

    container.addEventListener("click", handleClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Initial deterministic paint
    syncNow();

    return () => {
      container.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onEnterLens]);

  return (
    <div ref={containerRef} className="w-full relative">
      <style dangerouslySetInnerHTML={{ __html: CSS_STYLE }} />
      <div dangerouslySetInnerHTML={{ __html: MARKUP_HTML }} />
    </div>
  );
}
