## Generate Pydantic models from a JSON response

Paste a JSON object or array, or open a local file. Name the root model, then copy the code or download `models.py`. The generator runs in your browser and includes the imports for Python 3.10+ and Pydantic v2.

For example, name the model `User` and enter `{"userId":42,"active":true}`. The generated class uses a Python attribute named `user_id` while accepting the original key through an alias.

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

With Pydantic v2 installed, call `User.model_validate_json(text)` on the JSON string. Use `user.model_dump(by_alias=True, exclude_unset=True)` on the resulting instance to keep the original keys and omit fields that were absent.

## How are arrays, missing fields and null handled?

A top-level array uses `RootModel`. The generator examines all items and combines fields across objects. Nested models appear before the classes that use them.

If every object contains `name` but some values are null, a field such as `name: str | None` is still required. If some objects omit it, `name: str | None = None` allows it to be left out. These rules matter when validating API requests with FastAPI.

## What should I review before using the code?

Empty arrays, null-only fields and incompatible types can produce `Any`. Dates and URLs stay strings. A sample cannot tell you which keys the API guarantees, what values are allowed or which constraints to enforce. Review the types and defaults against the API contract. For a language-independent description, try the [JSON Schema generator](../json-schema-generator/).
