# Godot 骨架說明

下週新增一個功能，只照這份的資料夾和步驟做。這一輪沒有再搬玩法，現在能玩的那套仍在原來的腳本裡，骨架是給下週替換用的統一寫法。

## 資料夾

| 放什麼 | 路徑 | 現成範例 |
|---|---|---|
| 數值表 | `godot/data/*.json` | `data/example_realm.json` |
| 讀表 | `godot/scripts/skeleton/data_store.gd` | `XWDataStore` |
| 人物 | `godot/scripts/skeleton/actor.gd` | `XWActor` |
| 弟子 | `godot/scripts/skeleton/disciple.gd` | `XWDisciple` |
| 建築 | `godot/scripts/skeleton/building.gd` | `XWBuilding` |
| 物品與裝備 | `godot/scripts/skeleton/item.gd` | `XWItem` |
| 怪物 | `godot/scripts/skeleton/monster.gd` | `XWMonster` |
| 技能與功法 | `godot/scripts/skeleton/skill.gd` | `XWSkill` |
| 任務 | `godot/scripts/skeleton/task.gd` | `XWTask` |
| 面板 | `godot/scripts/ui/window_panel.gd` | `XWWindow`（繼承現有的 `XWPanel`） |
| 舊檔轉入 | `godot/scripts/save_convert.gd` | `XWSave` |
| 圖 | `godot/assets/bld/`、`godot/assets/icons/` | 正式版建築圖 |
| 搬移進度 | `docs/搬移清單.md` | 逐條勾 |

現在實際在跑的玩法仍集中在 `scripts/sim.gd`、`scripts/main.gd`、`scripts/tables.gd`、`scripts/rules.gd`。下週搬一條，就從這四個檔把該條挪到上表的位置，不要在 `sim.gd` 再堆新規則。

## 統一寫法

- 數值進 `data/` 的 json。程式只負責讀表和套用。不確定的數字不要補。
- 一個東西一種腳本：人、弟子、建築、物品、怪物、技能、任務分開。新的一種就照範例加一個腳本，用 `from_data` 吃資料列、`to_data` 吐存檔列。
- 存檔只新增欄位。讀舊檔用 `XWSave`，顯示名可以改，原檔那一份不寫回、不刪。
- 名字用遊戲裡已定的原創名。舊名只留在對照，例如赤霄四劍圖對四鋒束域圖。
- 新面板繼承 `XWWindow`。標題可拖、下方可改大小、有字級、有關閉。捲動用現成的捲動區，不要做拉超過會彈回去的效果。同一種數字只放一個面板。
- 介面文字用繁體中文。按鈕點了要有結果；做不到就寫原因，不要做成空按鈕。
- 聯機整章先不做。

## 下週加一個功能的步驟

1. 打開 `docs/搬移清單.md`，勾定要搬的那一條，看原版檔名。
2. 只讀那一個原版函式，確認輸入、輸出、會改到的存檔欄位。
3. 數字有表的，在 `godot/data/` 新增或補一列 json，用 `XWDataStore.load_json` 讀。
4. 行為寫進上表對應的腳本。屬於新種類就複製最近的範例改名。
5. 玩家看得到的說明用 `XWWindow` 開一個面板，不要新做視窗殼。
6. 若會讀舊檔，在 `XWSave` 加讀取，並確認原檔內容沒被改寫。
7. 在 `godot/tests/` 加這一條的定向測試。不要為了這一條重跑整套，也不要開瀏覽器長測。
8. 確認專案能建置。把清單那一條改成已搬。

## 這週先不要動的

玩法規則、地圖範圍、聯機、標題美術。骨架範例沒有接進現在的對局，避免把已經能玩的流程改壞。
