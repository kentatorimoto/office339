/**
 * 公開の切替。`OFFICE339_RELEASE=1` を付けてビルドしたときだけ、
 * 検索エンジン向けの公開（noindex を外す、解析を入れる、旧 URL を 308 で送る）にする。
 *
 * - Vercel の Production で切替が無い：ビルドを止める（本番全体が noindex になるのを防ぐ）
 * - Vercel の Preview・Development：切替が付いていても公開にしない
 * - Vercel の外（ローカル）：切替の値だけで決まる
 */
const vercelEnv = process.env.VERCEL_ENV;
const flag = process.env.OFFICE339_RELEASE === "1";

if (vercelEnv === "production" && !flag) {
  throw new Error("Vercel の Production には OFFICE339_RELEASE=1 が必要です（無いと本番全体が noindex になるため、ビルドを止めました）");
}

export const IS_RELEASE = flag && (!vercelEnv || vercelEnv === "production");
