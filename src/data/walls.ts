import type { WallItem } from "@/components/VintageWall";

const img = (id: string) => `https://framerusercontent.com/images/${id}`;

/** Home page “Vintage wall” — layout copied from the Framer section (positions converted to %). */
export const homeWall = {
  background: img("UK7auprHqIUKdLoAuIuk0vDh1QA.jpg"),
  items: [
    { image: img("3enEN0ALCbVd8WlaePHdsGK68A.jpg"), caption: "Vintage postcards", height: 280, pos: { left: "18%", top: "3%" } },
    { image: img("tYqkGBflJiYwdUa5hFVtaEtWMnU.jpg"), caption: "Vinyl Records", height: 160, pos: { right: "22%", top: "3%" } },
    { image: img("vBpRp08sZpnJ17IIqumQkFBDHo.png"), caption: "Retro Turntable", height: 120, pos: { left: "46%", top: "58%" } },
    { image: img("DMOKd3IkiYbFg6d0ilmwUaurXg.png"), caption: "Gramophone", height: 276, pos: { right: "11%", bottom: "0%" } },
    { caption: "MOWFAK", label: true, pos: { left: "8%", bottom: "14%" } },
  ] satisfies WallItem[],
};

/** About page “Vintage wall” (ATM in the desert). */
export const aboutWall = {
  background: img("by6PnUMdLBHqAtA4SCADKwAFrQ.png"),
  items: [
    { image: img("IvQJeVdIcOmccCG6WYqRVRxKM.png"), caption: "Nostalgic Life", height: 280, pos: { left: "10%", top: "2%" } },
    { image: img("mPCjlVRVISHpeQKs3eMgtjs3A.png"), caption: "Studio Arc", height: 160, pos: { right: "12%", top: "6%" } },
    { image: img("UD2w121qqCAvdTSa0b1xjKI4Wv8.jpg"), caption: "Television", height: 120, pos: { left: "10%", top: "60%" } },
    { image: img("kTqwpDJ1c63gZtU2p5CscQ8D1I.jpg"), caption: "Typewriter", height: 200, pos: { right: "8%", bottom: "2%" } },
    { caption: "RETRO", label: true, pos: { left: "34%", bottom: "8%" } },
  ] satisfies WallItem[],
};
