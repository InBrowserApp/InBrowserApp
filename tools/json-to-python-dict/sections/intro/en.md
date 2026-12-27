## Convert JSON to a Python dict or list

Paste a JSON object or array, or open a UTF-8 JSON file. The converter runs locally in your browser. Copy the expression into a notebook, a test fixture or a script. Downloading creates `data.py` with the same value assigned to the variable `data`. Review the contents before sharing the file, since it contains the original data.

For example, `{"id":"007","active":true,"tags":[null,"false"]}` becomes this Python dictionary.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

JSON objects become dictionaries and arrays become lists. The converter preserves key order, empty objects and empty lists. It changes `true`, `false` and `null` into `True`, `False` and `None` only when they are values outside strings. A key such as `"12"` stays a string.

## When to use json.loads instead

For an API response that changes at runtime, use `json.loads(text)` after `import json`. For an open file, use `json.load(file)`. A Python literal is useful for a fixed example you can edit without parsing JSON each time. For typed models and validation, use [JSON to Pydantic](../json-to-pydantic/).

## Large numbers and invalid input

Integer digits are copied directly. An ID like `9007199254740993` keeps its exact value. The converter limits integer literals to 4,300 digits to match Python’s default decimal conversion limit. Numbers with a decimal point or exponent become Python floats and may round. Keep identifiers with leading zeros in quotes.

Duplicate object keys are rejected to avoid losing a value. Remove comments and trailing commas, and use double quotes around keys. You can inspect malformed input in [JSON Repair](../json-repair/). The converter accepts up to 256 KiB, 32 nested containers and 20,000 object members and array elements combined.
