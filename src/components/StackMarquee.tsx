export function StackMarquee() {
  const items =
    "VNEAR LABS ★ REACT NATIVE ★ TYPESCRIPT ★ NODE.JS ★ NESTJS ★ POSTGRESQL ★ SQLITE FTS5 ★ RUST ★ TAURI V2 ★ APPLE MLX ★ LOCAL LLMS ★ PLAYWRIGHT ★ ARM64 LINUX KERNEL ★ LINUX 7.2.8 ★ LK2ND DUAL-BOOT ★ QUALCOMM SDM429 ★ EMBEDDED C++ ★ PYTHON ★ DOCKER ★";

  return (
    <div className="w-full bg-[#0B3D2E] text-[#FFD93B] border-t-4 border-b-4 border-[#0B3D2E] py-4 px-8 font-pixel text-xs leading-loose overflow-hidden whitespace-nowrap select-none">
      <div className="mq flex" style={{ animationDuration: "50s" }}>
        <span className="pr-12">{items}</span>
        <span className="pr-12">{items}</span>
        <span className="pr-12">{items}</span>
        <span className="pr-12">{items}</span>
      </div>
    </div>
  );
}

