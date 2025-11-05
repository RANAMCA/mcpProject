# MCP Test Server

A simple but functional Model Context Protocol (MCP) server built with TypeScript that demonstrates the core concepts of Resources, Tools, and Prompts.

## What is MCP?

The Model Context Protocol (MCP) is an open protocol that enables seamless integration between AI applications and external data sources. This server demonstrates the three main building blocks:

- **Resources**: Expose data and content (read-only)
- **Tools**: Enable actions and computations
- **Prompts**: Provide templated interactions

## Features

This test server implements:

### Resources
- `todo://list` - Access todo items
- `todo://stats` - View todo statistics
- `file://project-info` - Project information

### Tools
- `calculate` - Basic arithmetic operations (add, subtract, multiply, divide)
- `add_todo` - Create new todo items
- `complete_todo` - Mark todos as completed
- `reverse_text` - Reverse strings
- `count_words` - Count words and characters

### Prompts
- `code_review` - Generate code review checklists
- `explain_code` - Code explanation templates
- `todo_summary` - Todo list summaries with prioritization help

## Installation

1. Install dependencies:
```bash
npm install
```

2. Build the TypeScript code:
```bash
npm run build
```

## Usage

### With Claude Desktop

1. Add this server to your Claude Desktop configuration file:

**MacOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "mcp-test-server": {
      "command": "node",
      "args": ["/absolute/path/to/mcpProject/build/index.js"]
    }
  }
}
```

2. Restart Claude Desktop

3. Test the connection by asking Claude:
   - "What resources are available?"
   - "Add a todo: Test MCP server"
   - "Calculate 42 times 8"

### Development Mode

Run in watch mode for development:
```bash
npm run watch
```

### Direct Testing

You can also test using the MCP Inspector or by manually sending JSON-RPC messages over stdio.

## Project Structure

```
mcpProject/
├── src/
│   └── index.ts          # Main MCP server implementation
├── build/                # Compiled JavaScript (generated)
├── examples/
│   └── usage-examples.md # Usage examples
├── package.json
├── tsconfig.json
└── README.md
```

## Learning Resources

- [MCP Documentation](https://modelcontextprotocol.io/)
- [MCP Specification](https://spec.modelcontextprotocol.io/)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)

## Examples

See [examples/usage-examples.md](examples/usage-examples.md) for detailed usage examples.

## Extending the Server

This server is designed to be a learning tool. You can extend it by:

1. Adding new resources (e.g., file system access, database queries)
2. Creating additional tools (e.g., API calls, data transformations)
3. Defining custom prompts for your specific use cases

## License

MIT
