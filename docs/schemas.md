---
layout: docs
title: "Schemas"
permalink: /docs/schemas/
description: "Define JSON schemas in DocRouter to get consistent, validated extraction output. Use the schema editor or API to structure extracted data from any document type."
features:
  - icon: table
    title: "Structured output:"
    text: "data comes back in a consistent JSON format."
  - icon: check
    title: "Type validation:"
    text: "fields are validated against their defined types."
  - icon: lock
    title: "Strict mode:"
    text: "every field is required, so the output is always complete."
  - icon: cube
    title: "No post-processing:"
    text: "your application can use the output as it is."
best_practices:
  - title: "Clear descriptions:"
    text: "write detailed field descriptions that tell the model what to extract and in which format."
  - title: "The right types:"
    text: "use `string` for formatted values such as currency, `number` for values you calculate with."
  - title: "Keep it simple:"
    text: "basic types work across all LLM providers."
  - title: "All fields required:"
    text: "in strict mode every field is in the `required` array; missing data comes back as empty strings or defaults."
  - title: "Design schemas with AI:"
    text: "it's much easier to have AI design schemas and prompts than to write them by hand. Use the [DocRouter MCP server](/docs/mcp/) in Claude Code or Cursor, or the [Configuration Agent](/docs/configuration-agent/) in the Chat tab on a document."
learn_more:
  - { title: "Prompts", url: "/docs/prompts/", text: "Instructions for data extraction" }
  - { title: "REST API", url: "/docs/rest-api/", text: "Create and manage schemas programmatically" }
  - { title: "JSON Schema", url: "https://json-schema.org/", text: "The standard format" }
---

<div class="docs-compact" markdown="1">

Schemas define the structure of the data a prompt extracts. They use JSON Schema with strict mode, so the output always matches the structure you define.

## Get started

### Design the schema
{: .step data-step="1"}

List the fields you need and choose their types: string, number, array, object.

### Create it
{: .step data-step="2"}

Define the fields with clear descriptions in the schema editor or through the API. In strict mode every field is required.

### Link it to prompts
{: .step data-step="3"}

Connect the schema to prompts, so the extracted data matches it exactly.

## What a schema gives you

{% include icon-list-panel.html items=page.features %}

## Schema format

Schemas follow OpenAI's Structured Outputs format:

```json
{
  "type": "json_schema",
  "json_schema": {
    "name": "document_extraction",
    "schema": {
      "type": "object",
      "properties": {
        "field_name": {
          "type": "string",
          "description": "Clear description of what to extract"
        }
      },
      "required": ["field_name"],
      "additionalProperties": false
    },
    "strict": true
  }
}
```

Key requirements:

- Every property is in the `required` array.
- `additionalProperties: false` is set at every level.
- `strict: true` makes the model follow the schema exactly.

## Field types

| Type | Use for |
|---|---|
| `string` | Text, names, addresses, formatted numbers |
| `number` | Numeric values for calculations |
| `integer` | Whole numbers |
| `boolean` | True or false values |
| `array` | Lists of items, such as line items |
| `object` | Nested structures, such as an address or contact |
{: .minimal-table}

## Best practices

{% include checklist-panel.html items=page.best_practices %}

## Designing schemas with AI

Writing complex JSON schemas by hand is error-prone. With the DocRouter [MCP server](/docs/mcp/) in Claude Code or Cursor, you manage schemas in plain language:

1. **Generate:** "Create a DocRouter schema for medical invoices with patient name, date, and a list of procedures."
2. **Update:** "Add a 'total_tax' field to my existing Invoice schema."
3. **Validate:** the AI checks that `strict: true`, `additionalProperties: false` and the `required` arrays are set correctly.

You decide *what* data you need; the AI handles the JSON Schema details.

## Learn more

{% include link-rows.html items=page.learn_more %}

</div>
