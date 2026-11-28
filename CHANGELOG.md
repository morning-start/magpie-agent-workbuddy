# Changelog

## 0.1.1 — 2026-11-28

- `bin` 写成 npm 自己会规整成的形式（`cli.mjs`，不再带 `./`），发布时不再有 auto-correct 警告。
- README 的安装说明换成 `npm:` 前缀，并说明为什么（magpie 会先读社区插件列表，读不到就直接失败）。
- 发布改走 npm **Trusted Publisher（OIDC）**：仓库不再保存 `NPM_TOKEN`，版本照旧带 provenance。
- 内容与 0.1.0 相同，没有行为变化。

## 0.1.0 — 2026-11-28

绗竴涓増鏈€?
- magpie 鐨?Agents 椤垫柊澧?**WorkBuddy (Magpie)** 涓€琛岋細鎵撳紑鍗虫妸 magpie 鎻愪緵鐨勬ā鍨嬩笌璺敱缁勫啓杩?`~/.workbuddy/models.json`锛屽叧鎺夊嵆鎾ゅ洖銆?- 鏉＄洰鎸?WorkBuddy 5.11.3 鑷繁鐨勫瓧娈佃鍒欑敓鎴愶細`vendor: "Custom"`銆佺綉鍏?`/v1` 鍦板潃 + `useCustomProtocol: false`銆乣supportsToolCall/Images/Reasoning`銆乣reasoning.supportedEfforts`锛坄none` 鎶樻垚 `canDisableThinking`锛夈€乣maxInputTokens/maxOutputTokens`銆?- 鍙拌处 `~/.workbuddy/magpie-local-managed.json`锛氬彧鏀硅嚜宸卞啓杩囩殑鏉＄洰锛沵agpie 鑷甫 WorkBuddy 琛屽啓鐨勩€佺敤鎴锋墜鍐欑殑涓€寰嬭烦杩囷紱鍦?WorkBuddy 閲屾墜鏀硅繃鐨勬潯鐩繚鐣欑敤鎴风殑鐗堟湰骞舵斁寮冩墍鏈夋潈銆?- 姣?5 绉掑悓姝ヤ竴娆★紱妯″瀷鎴栫綉鍏冲瘑閽ュ彉鍖栧嵆鏃舵洿鏂帮紱`models.json` 姘歌繙鍐欐垚鏉＄洰鏁扮粍锛堣鍒?`{"models": [鈥}` 杩欑澶栧３鏃跺厛鎶婃潯鐩杩涙潵锛屽啓鍥炴椂瑙勬暣鎴愭暟缁勶級锛涜В鏋愬け璐ュ彧鎶ョ姸鎬併€佷笉瑕嗙洊锛堝蹇?UTF-8 BOM锛夈€?- Library 鎺ュ叆锛歁CP 鏈嶅姟鍣ㄥ啓杩?`~/.workbuddy/mcp.json`锛坈laude 鏍煎紡锛夛紝鎶€鑳借繘 `~/.workbuddy/skills`銆?- `magpie-workbuddy setup|status|models|sync|restore` 鍛戒护銆?- 26 涓崟鍏冩祴璇曪紝鍚复鏃?home 鐨勭鍒扮鍚屾锛涘湪闅旂鐨?magpie 娌欑閲岄獙璇佽繃鎵撳紑銆佸悓姝ャ€佸叧鎺夌殑瀹屾暣鍥炶矾銆