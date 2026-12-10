import ivoryAsset from "@/assets/ember-ivory.webp.asset.json";
import stallionAsset from "@/assets/ember-royal.webp.asset.json";
import silverAsset from "@/assets/ember-lemon.webp.asset.json";
import copperAsset from "@/assets/ember-peach.webp.asset.json";
import pearlAsset from "@/assets/ember-sage.webp.asset.json";
import goldAsset from "@/assets/ember-rose.webp.asset.json";
import asset22 from "@/assets/welcome.jpg.asset.json";

const GAME_ASSETS: Record<string, string> = {
  "/game/crew-mira.webp": pearlAsset.url,
  "/game/crew-pip.webp": ivoryAsset.url,
  "/game/crew-rex.webp": copperAsset.url,
  "/game/crew-volt.webp": silverAsset.url,
  "/game/crew-zenith.webp": goldAsset.url,
  "/game/nav-friends.webp": pearlAsset.url,
  "/game/nav-mine.webp": stallionAsset.url,
  "/game/nav-quests.webp": silverAsset.url,
  "/game/nav-servers.webp": copperAsset.url,
  "/game/nav-wallet.webp": goldAsset.url,
  "/game/srv-1.webp": ivoryAsset.url,
  "/game/srv-2.webp": silverAsset.url,
  "/game/srv-3.webp": copperAsset.url,
  "/game/srv-4.webp": pearlAsset.url,
  "/game/srv-5.webp": goldAsset.url,
  "/game/srv-6.webp": stallionAsset.url,
  "/game/srv-7.webp": ivoryAsset.url,
  "/game/srv-8.webp": silverAsset.url,
  "/game/srv-9.webp": stallionAsset.url,
  "/game/talon-coin.png": stallionAsset.url,
  "/game/talon-coin.webp": stallionAsset.url,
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
