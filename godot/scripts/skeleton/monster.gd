class_name XWMonster
extends RefCounted
## 怪物範例。血量與攻擊從資料列來，不在腳本裡寫死一種怪。

var id: int = 0
var type_id: String = ""
var hp: float = 1.0

func from_data(row: Dictionary) -> void:
	id = int(row.get("id", 0))
	type_id = str(row.get("type", ""))
	hp = float(row.get("hp", 1))
