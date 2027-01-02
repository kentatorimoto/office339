// 案件ごとの記録ページ。JSON は正本（make_source.py）から build.py で書き出す。JSON を直接直さない。
import type { Page } from "@/lib/content";
import ganke_fes from "./ganke-fes.json";

export const records: Record<string, Page> = {
  "ganke-fes": ganke_fes as unknown as Page,
};
