class_name XWSkill
extends RefCounted
## 技能與功法範例。倍率、冷卻、境界都在資料列。

var id: String = ""
var display_name: String = ""
var realm: int = 0
var cooldown: float = 1.0

func from_data(row: Dictionary) -> void:
	id = str(row.get("id", ""))
	display_name = str(row.get("name", ""))
	realm = int(row.get("realm", 0))
	cooldown = float(row.get("cooldown", 1))
