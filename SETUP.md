# Setup Instructions

This guide will help you set up and test the MCP Test Server with Claude Desktop.

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)
- Claude Desktop application

## Step 1: Install Dependencies

```bash
cd /path/to/mcpProject
npm install
```

## Step 2: Build the Server

```bash
npm run build
```

This will compile the TypeScript code to JavaScript in the `build/` directory.

## Step 3: Configure Claude Desktop

### Find Your Configuration File

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Windows:**
```
%APPDATA%\Claude\claude_desktop_config.json
```

**Linux:**
```
~/.config/Claude/claude_desktop_config.json
```

### Edit the Configuration

1. Open the configuration file in a text editor
2. Add the MCP server configuration:

```json
{
  "mcpServers": {
    "mcp-test-server": {
      "command": "node",
      "args": [
        "/absolute/path/to/mcpProject/build/index.js"
      ]
    }
  }
}
```

**Important:** Replace `/absolute/path/to/mcpProject` with the actual absolute path to your project directory.

Example:
- macOS/Linux: `/Users/yourname/projects/mcpProject/build/index.js`
- Windows: `C:\\Users\\yourname\\projects\\mcpProject\\build\\index.js`

### If You Have Multiple Servers

If you already have other MCP servers configured, add this one to the existing list:

```json
{
  "mcpServers": {
    "existing-server": {
      "command": "...",
      "args": ["..."]
    },
    "mcp-test-server": {
      "command": "node",
      "args": [
        "/absolute/path/to/mcpProject/build/index.js"
      ]
    }
  }
}
```

## Step 4: Restart Claude Desktop

1. Quit Claude Desktop completely
2. Relaunch Claude Desktop
3. The MCP server should now be connected

## Step 5: Test the Connection

Try these commands in Claude Desktop to verify the server is working:

### Test Resources
```
What resources are available?
Show me the todo list
What are my todo statistics?
```

### Test Tools
```
Calculate 25 + 17
Add a todo: Learn about MCP Resources
Complete todo #1
Reverse the text "Hello MCP"
Count words in "The Model Context Protocol is amazing"
```

### Test Prompts
```
Give me a code review checklist for TypeScript
Explain code for beginners
Summarize my todos
```

## Troubleshooting

### Server Not Connecting

1. **Check the path**: Make sure the path in your config is absolute and correct
2. **Rebuild**: Run `npm run build` again
3. **Check logs**: Look at Claude Desktop's logs for error messages
4. **Permissions**: Ensure the `build/index.js` file is readable

### Build Errors

If you get build errors:

```bash
# Clean and rebuild
rm -rf build node_modules
npm install
npm run build
```

### Dependencies Not Installing

Make sure you're using Node.js 18 or higher:

```bash
node --version
```

If needed, update Node.js from [nodejs.org](https://nodejs.org/)

## Development Workflow

For active development, use watch mode:

```bash
npm run watch
```

This will automatically rebuild when you make changes to the TypeScript files. You'll need to restart Claude Desktop to pick up the changes.

## Verifying the Build

To verify the build was successful:

```bash
ls -la build/
```

You should see:
- `index.js` - The compiled server code
- `index.d.ts` - TypeScript declarations
- `index.js.map` - Source map for debugging

## Testing Without Claude Desktop

You can test the server manually using the MCP Inspector tool:

```bash
npx @modelcontextprotocol/inspector node build/index.js
```

This will open a web interface for testing the MCP server.

## Next Steps

- Check out [examples/usage-examples.md](examples/usage-examples.md) for detailed usage examples
- Modify `src/index.ts` to add your own resources, tools, and prompts
- Read the [MCP documentation](https://modelcontextprotocol.io/) to learn more
