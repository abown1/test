class_name XWDataStore
extends RefCounted
## 數值只從 data/ 的 json 讀。程式裡不要再寫死一張新表。

static func load_json(path: String) -> Variant:
	var text := FileAccess.get_file_as_string(path)
	if text == "":
		push_error("讀不到資料表：" + path)
		return null
	var data = JSON.parse_string(text)
	if data == null:
		push_error("資料表不是合格的 json：" + path)
	return data

static func example_realm() -> Dictionary:
	var data = load_json("res://data/example_realm.json")
	if typeof(data) != TYPE_DICTIONARY:
		return {}
	return data
