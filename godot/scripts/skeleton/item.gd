class_name XWItem
extends RefCounted
## 物品與裝備範例。舊名對新名只放對照表，轉入時改顯示名，不刪原檔那一筆。

var id: int = 0
var type_id: String = ""
var display_name: String = ""
var old_name: String = ""

func from_data(row: Dictionary) -> void:
	id = int(row.get("id", 0))
	type_id = str(row.get("tid", row.get("t", "")))
	display_name = str(row.get("n", ""))
	old_name = str(row.get("old_n", ""))

static func rename_known(row: Dictionary) -> Dictionary:
	var copy := row.duplicate(true)
	if str(copy.get("n", "")) == XWData.ZHIBAO_OLD or str(copy.get("tid", "")) == XWData.ZHIBAO_TID:
		if str(copy.get("n", "")) != "":
			copy["old_n"] = copy.get("n")
		copy["n"] = XWData.ZHIBAO_NEW
	return copy
