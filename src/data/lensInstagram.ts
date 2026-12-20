export interface FeaturedInstagramPost {
  id: string;
  url: string;
  imgIndex: number;
  src: string;
  tag: string;
  location: string;
  title: string;
  caption: string;
  gear: string;
  account: string;
}

export const FEATURED_INSTAGRAM_POSTS: FeaturedInstagramPost[] = [
  {
    id: "ig-cp-signal",
    url: "https://www.instagram.com/p/Dg5gWdyzdfc/",
    imgIndex: 0,
    src: "/images/lens/ig/ig_cp_signal.jpg",
    tag: "COLOR GRADE // SINGLE",
    location: "CONNAUGHT PLACE, DELHI",
    title: "RANDOM FRAMES // CP NIGHT",
    caption: "Red pedestrian signal glowing against deep teal dusk foliage in Connaught Place.",
    gear: "SONY ALPHA A6700 · DAVINCI RESOLVE",
    account: "@unfocused.nerd",
  },
  {
    id: "ig-net-cast",
    url: "https://www.instagram.com/p/DTmtOKgk8_K/?img_index=1",
    imgIndex: 1,
    src: "/images/lens/ig/ig_net_cast.jpg",
    tag: "DOCUMENTARY // SLIDE 01",
    location: "ODISHA, INDIA",
    title: "CAMERA MERE HATH...",
    caption: "Wooden boat cutting across open blue river water as cast-net spray catches midday sun.",
    gear: "CANON EOS 1500D · EF-S 18-55MM",
    account: "@unfocused.nerd",
  },
  {
    id: "ig-peacock",
    url: "https://www.instagram.com/p/DeM_O2kk2Xm/?img_index=1",
    imgIndex: 1,
    src: "/images/lens/ig/ig_peacock.jpg",
    tag: "WILDLIFE // SLIDE 01",
    location: "CANOPY STUDY",
    title: "OKAY! YEH DUNIYA.",
    caption: "Telephoto portrait isolating shimmering cobalt plumage against deep crimson bokeh.",
    gear: "NIKON D3500 · 70-300MM",
    account: "@unfocused.nerd",
  },
  {
    id: "ig-golden-haze",
    url: "https://www.instagram.com/p/Dgnmh8ck7gu/?img_index=1",
    imgIndex: 1,
    src: "/images/lens/ig/ig_golden_haze.jpg",
    tag: "HERITAGE // SLIDE 01",
    location: "OLD DELHI, INDIA",
    title: "GOLDEN HAZE // SILHOUETTES",
    caption: "Morning mist dissolving sandstone domes into warm gold behind silhouetted passersby.",
    gear: "SONY ALPHA A6700 · E 18-135MM",
    account: "@unfocused.nerd",
  },
];
