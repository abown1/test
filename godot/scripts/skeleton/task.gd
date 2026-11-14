class_name XWTask
extends RefCounted
## 任務範例。任務板只從資料列組出來，不在面板腳本裡寫死條目。

var id: String = ""
var title: String = ""
var done: bool = false

func from_data(row: Dictionary) -> void:
	id = str(row.get("id", ""))
	title = str(row.get("title", ""))
	done = bool(row.get("done", false))
