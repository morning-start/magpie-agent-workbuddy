# Changelog

## 0.1.0

第一个版本。

- magpie 的 Agents 页新增 **WorkBuddy (Magpie)** 一行：打开即把 magpie 提供的模型与路由组写进 `~/.workbuddy/models.json`，关掉即撤回。
- 条目按 WorkBuddy 5.11.3 自己的字段规则生成：`vendor: "Custom"`、网关 `/v1` 地址 + `useCustomProtocol: false`、`supportsToolCall/Images/Reasoning`、`reasoning.supportedEfforts`（`none` 折成 `canDisableThinking`）、`maxInputTokens/maxOutputTokens`。
- 台账 `~/.workbuddy/magpie-local-managed.json`：只改自己写过的条目；magpie 自带 WorkBuddy 行写的、用户手写的一律跳过；在 WorkBuddy 里手改过的条目保留用户的版本并放弃所有权。
- 每 5 秒同步一次；模型或网关密钥变化即时更新；`models.json` 永远写成条目数组（读到 `{"models": […]}` 这种外壳时先把条目读进来，写回时规整成数组）；解析失败只报状态、不覆盖（容忍 UTF-8 BOM）。
- Library 接入：MCP 服务器写进 `~/.workbuddy/mcp.json`（claude 格式），技能进 `~/.workbuddy/skills`。
- `magpie-workbuddy setup|status|models|sync|restore` 命令。
- 26 个单元测试，含临时 home 的端到端同步；在隔离的 magpie 沙箱里验证过打开、同步、关掉的完整回路。