import asset0 from "@/assets/crew-mira.webp.asset.json";
import asset1 from "@/assets/crew-pip.webp.asset.json";
import asset2 from "@/assets/crew-rex.webp.asset.json";
import asset3 from "@/assets/crew-volt.webp.asset.json";
import asset4 from "@/assets/crew-zenith.webp.asset.json";
import asset5 from "@/assets/nav-friends.webp.asset.json";
import asset6 from "@/assets/nav-mine.webp.asset.json";
import asset7 from "@/assets/nav-quests.webp.asset.json";
import asset8 from "@/assets/nav-servers.webp.asset.json";
import asset9 from "@/assets/nav-wallet.webp.asset.json";
import asset10 from "@/assets/srv-1.webp.asset.json";
import asset11 from "@/assets/srv-2.webp.asset.json";
import asset12 from "@/assets/srv-3.webp.asset.json";
import asset13 from "@/assets/srv-4.webp.asset.json";
import asset14 from "@/assets/srv-5.webp.asset.json";
import asset15 from "@/assets/srv-6.webp.asset.json";
import asset16 from "@/assets/srv-7.webp.asset.json";
import asset17 from "@/assets/srv-8.webp.asset.json";
import asset18 from "@/assets/srv-9.webp.asset.json";
import asset19 from "@/assets/talon-coin.png.asset.json";
import asset20 from "@/assets/talon-coin.webp.asset.json";
import asset21 from "@/assets/talon-icon.png.asset.json";
import asset22 from "@/assets/welcome.jpg.asset.json";

const GAME_ASSETS: Record<string, string> = {
  "/game/crew-mira.webp": asset0.url,
  "/game/crew-pip.webp": asset1.url,
  "/game/crew-rex.webp": asset2.url,
  "/game/crew-volt.webp": asset3.url,
  "/game/crew-zenith.webp": asset4.url,
  "/game/nav-friends.webp": asset5.url,
  "/game/nav-mine.webp": asset6.url,
  "/game/nav-quests.webp": asset7.url,
  "/game/nav-servers.webp": asset8.url,
  "/game/nav-wallet.webp": asset9.url,
  "/game/srv-1.webp": asset10.url,
  "/game/srv-2.webp": asset11.url,
  "/game/srv-3.webp": asset12.url,
  "/game/srv-4.webp": asset13.url,
  "/game/srv-5.webp": asset14.url,
  "/game/srv-6.webp": asset15.url,
  "/game/srv-7.webp": asset16.url,
  "/game/srv-8.webp": asset17.url,
  "/game/srv-9.webp": asset18.url,
  "/game/talon-coin.png": asset19.url,
  "/game/talon-coin.webp": asset20.url,
  "/game/talon-icon.png": asset21.url,
  "/game/welcome.jpg": asset22.url,
};

export function gameAsset(path: string): string {
  return GAME_ASSETS[path] ?? path;
}

export function bundledGameAsset(path: string): string | undefined {
  return GAME_ASSETS[path];
}
