class_name XWActor
extends RefCounted
## 地圖上的人。玩家和弟子都從這裡長出來。

var id: int = 0
var display_name: String = ""
var x: float = 0.0
var y: float = 0.0

func from_data(row: Dictionary) -> void:
	id = int(row.get("id", 0))
	display_name = str(row.get("name", ""))
	x = float(row.get("x", 0))
	y = float(row.get("y", 0))

func to_data() -> Dictionary:
	return {"id": id, "name": display_name, "x": x, "y": y}
