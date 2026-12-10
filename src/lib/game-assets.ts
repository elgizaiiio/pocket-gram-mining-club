import ivoryAsset from "@/assets/ember-ivory.webp.asset.json";
import stallionAsset from "@/assets/ember-royal.webp.asset.json";
import silverAsset from "@/assets/ember-lemon.webp.asset.json";
import copperAsset from "@/assets/ember-peach.webp.asset.json";
import pearlAsset from "@/assets/ember-sage.webp.asset.json";
import goldAsset from "@/assets/ember-rose.webp.asset.json";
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
import asset22 from "@/assets/welcome.jpg.asset.json";

const GAME_ASSETS: Record<string, string> = {
  "/game/crew-mira.webp": pearlAsset.url,
  "/game/crew-pip.webp": ivoryAsset.url,
  "/game/crew-rex.webp": copperAsset.url,
  "/game/crew-volt.webp": silverAsset.url,
  "/game/crew-zenith.webp": goldAsset.url,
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
  "/game/talon-icon.png": stallionAsset.url,
  "/game/welcome.jpg": asset22.url,
};

export function gameAsset(path: string): string {
  return GAME_ASSETS[path] ?? path;
}

export function bundledGameAsset(path: string): string | undefined {
  return GAME_ASSETS[path];
}

export function isCrewAsset(url: string): boolean {
  return [stallionAsset.url, ivoryAsset.url, silverAsset.url, copperAsset.url, pearlAsset.url, goldAsset.url].includes(url);
}
