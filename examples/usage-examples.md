# MCP Test Server Usage Examples

This document demonstrates how to use the various features of the MCP test server.

## Resources

Resources provide read-only access to data and information.

### Available Resources

1. **todo://list** - View all todo items
2. **todo://stats** - View todo list statistics
3. **file://project-info** - View project information

### Example Usage

When connected to Claude Desktop or another MCP client, you can access resources like:

- "Show me the todo list" (accesses todo://list)
- "What are my todo statistics?" (accesses todo://stats)
- "Tell me about this project" (accesses file://project-info)

## Tools

Tools are functions that perform actions or computations.

### Available Tools

#### 1. calculate
Performs basic arithmetic operations.

**Parameters:**
- `operation`: "add", "subtract", "multiply", or "divide"
- `a`: First number
- `b`: Second number

**Example:**
```
Calculate 25 + 17
Multiply 8 by 9
Divide 100 by 4
```

#### 2. add_todo
Adds a new todo item to the list.

**Parameters:**
- `title`: The todo item title

**Example:**
```
Add a todo: "Review MCP documentation"
Create a new task: "Test server with Claude Desktop"
```

#### 3. complete_todo
Marks a todo item as completed.

**Parameters:**
- `id`: The ID of the todo item

**Example:**
```
Complete todo #2
Mark task 1 as done
```

#### 4. reverse_text
Reverses a string of text.

**Parameters:**
- `text`: The text to reverse

**Example:**
```
Reverse the text "Hello World"
Flip this string: "MCP Server"
```

#### 5. count_words
Counts words and characters in text.

**Parameters:**
- `text`: The text to analyze

**Example:**
```
Count words in "The quick brown fox jumps over the lazy dog"
How many words are in this paragraph?
```

## Prompts

Prompts are templates that help structure interactions.

### Available Prompts

#### 1. code_review
Generates a comprehensive code review checklist.

**Arguments:**
- `language`: Programming language (required)

**Example:**
```
Give me a code review checklist for Python
Review this JavaScript code
```

#### 2. explain_code
Provides a template for code explanations.

**Arguments:**
- `complexity`: "beginner", "intermediate", or "advanced" (optional)

**Example:**
```
Explain this code for beginners
Help me understand this code at an intermediate level
```

#### 3. todo_summary
Generates a summary of the current todo list with prioritization help.

**Example:**
```
Summarize my todos
Help me organize my task list
```

## Testing the Server

### With Claude Desktop

1. Add the server to your Claude Desktop configuration
2. Restart Claude Desktop
3. Try commands like:
   - "What resources are available?"
   - "Add a todo: Test MCP server"
   - "Calculate 123 times 456"
   - "Show me a code review checklist for TypeScript"

### Manual Testing

You can test the server using the MCP Inspector tool or by sending JSON-RPC messages directly.

## Tips

- Resources are read-only; use tools to modify data
- Tools can be called multiple times in sequence
- Prompts help structure complex queries
- The todo list persists only during the server session (it's in-memory)
