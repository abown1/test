class_name XWDisciple
extends XWActor
## 弟子範例。指令用代號，畫面文字另查資料表，不要在這裡寫死中文按鈕。

var order: String = "dai"
var post: String = "雜役"

func from_data(row: Dictionary) -> void:
	super.from_data(row)
	order = str(row.get("order", row.get("job", "dai")))
	post = str(row.get("post", "雜役"))

func to_data() -> Dictionary:
	var row := super.to_data()
	row["kind"] = "disciple"
	row["order"] = order
	row["post"] = post
	return row
