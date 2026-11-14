class_name XWBuilding
extends RefCounted
## 建築範例。費用、工時、圖檔路徑放 data，不寫在這個腳本。

var id: int = 0
var type_id: String = ""
var built: bool = false

func from_data(row: Dictionary) -> void:
	id = int(row.get("id", 0))
	type_id = str(row.get("type", ""))
	built = bool(row.get("built", false))

func sprite_path() -> String:
	return "res://assets/bld/%s.webp" % type_id
