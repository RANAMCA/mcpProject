#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import * as fs from "fs";
import * as path from "path";

// Sample data store (in a real server, this might be a database)
interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
}

let todos: TodoItem[] = [
  { id: 1, title: "Learn MCP fundamentals", completed: true },
  { id: 2, title: "Build a test MCP server", completed: false },
  { id: 3, title: "Test with Claude Desktop", completed: false },
];

// Create the MCP server
const server = new Server(
  {
    name: "mcp-test-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      resources: {},
      tools: {},
      prompts: {},
    },
  }
);

/**
 * RESOURCES
 * Resources provide context and data that can be read by the client
 */

// List available resources
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: "todo://list",
        mimeType: "application/json",
        name: "Todo List",
        description: "A list of todo items",
      },
      {
        uri: "todo://stats",
        mimeType: "application/json",
        name: "Todo Statistics",
        description: "Statistics about the todo list",
      },
      {
        uri: "file://project-info",
        mimeType: "text/plain",
        name: "Project Information",
        description: "Information about this MCP server project",
      },
    ],
  };
});

// Read a specific resource
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const uri = request.params.uri.toString();

  switch (uri) {
    case "todo://list":
      return {
        contents: [
          {
            uri,
            mimeType: "application/json",
            text: JSON.stringify(todos, null, 2),
          },
        ],
      };

    case "todo://stats":
      const completed = todos.filter((t) => t.completed).length;
      const total = todos.length;
      const stats = {
        total,
        completed,
        pending: total - completed,
        completionRate: total > 0 ? (completed / total) * 100 : 0,
      };
      return {
        contents: [
          {
            uri,
            mimeType: "application/json",
            text: JSON.stringify(stats, null, 2),
          },
        ],
      };

    case "file://project-info":
      return {
        contents: [
          {
            uri,
            mimeType: "text/plain",
            text: `MCP Test Server Project
======================

This is a demonstration MCP server that showcases:
- Resources: Todo list and statistics
- Tools: Calculator, todo management, and text manipulation
- Prompts: Code review and explanation templates

Built with the Model Context Protocol SDK for learning purposes.`,
          },
        ],
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
});

/**
 * TOOLS
 * Tools are functions that the client can invoke to perform actions
 */

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "calculate",
        description: "Perform basic arithmetic calculations",
        inputSchema: {
          type: "object",
          properties: {
            operation: {
              type: "string",
              enum: ["add", "subtract", "multiply", "divide"],
              description: "The arithmetic operation to perform",
            },
            a: {
              type: "number",
              description: "First number",
            },
            b: {
              type: "number",
              description: "Second number",
            },
          },
          required: ["operation", "a", "b"],
        },
      },
      {
        name: "add_todo",
        description: "Add a new todo item to the list",
        inputSchema: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "The title of the todo item",
            },
          },
          required: ["title"],
        },
      },
      {
        name: "complete_todo",
        description: "Mark a todo item as completed",
        inputSchema: {
          type: "object",
          properties: {
            id: {
              type: "number",
              description: "The ID of the todo item to complete",
            },
          },
          required: ["id"],
        },
      },
      {
        name: "reverse_text",
        description: "Reverse a string of text",
        inputSchema: {
          type: "object",
          properties: {
            text: {
              type: "string",
              description: "The text to reverse",
            },
          },
          required: ["text"],
        },
      },
      {
        name: "count_words",
        description: "Count the number of words in a text",
        inputSchema: {
          type: "object",
          properties: {
            text: {
              type: "string",
              description: "The text to analyze",
            },
          },
          required: ["text"],
        },
      },
    ],
  };
});

// Handle tool invocations
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "calculate": {
      const { operation, a, b } = args as {
        operation: string;
        a: number;
        b: number;
      };
      let result: number;

      switch (operation) {
        case "add":
          result = a + b;
          break;
        case "subtract":
          result = a - b;
          break;
        case "multiply":
          result = a * b;
          break;
        case "divide":
          if (b === 0) {
            throw new Error("Division by zero");
          }
          result = a / b;
          break;
        default:
          throw new Error(`Unknown operation: ${operation}`);
      }

      return {
        content: [
          {
            type: "text",
            text: `Result: ${a} ${operation} ${b} = ${result}`,
          },
        ],
      };
    }

    case "add_todo": {
      const { title } = args as { title: string };
      const newTodo: TodoItem = {
        id: Math.max(...todos.map((t) => t.id), 0) + 1,
        title,
        completed: false,
      };
      todos.push(newTodo);

      return {
        content: [
          {
            type: "text",
            text: `Added todo: ${title} (ID: ${newTodo.id})`,
          },
        ],
      };
    }

    case "complete_todo": {
      const { id } = args as { id: number };
      const todo = todos.find((t) => t.id === id);

      if (!todo) {
        throw new Error(`Todo with ID ${id} not found`);
      }

      todo.completed = true;

      return {
        content: [
          {
            type: "text",
            text: `Marked todo as completed: ${todo.title}`,
          },
        ],
      };
    }

    case "reverse_text": {
      const { text } = args as { text: string };
      const reversed = text.split("").reverse().join("");

      return {
        content: [
          {
            type: "text",
            text: `Original: ${text}\nReversed: ${reversed}`,
          },
        ],
      };
    }

    case "count_words": {
      const { text } = args as { text: string };
      const words = text.trim().split(/\s+/);
      const count = text.trim() === "" ? 0 : words.length;

      return {
        content: [
          {
            type: "text",
            text: `Word count: ${count}\nCharacter count: ${text.length}`,
          },
        ],
      };
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

/**
 * PROMPTS
 * Prompts are templates that help users interact with the MCP server
 */

// List available prompts
server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return {
    prompts: [
      {
        name: "code_review",
        description: "Generate a code review checklist",
        arguments: [
          {
            name: "language",
            description: "Programming language",
            required: true,
          },
        ],
      },
      {
        name: "explain_code",
        description: "Get a template for explaining code",
        arguments: [
          {
            name: "complexity",
            description: "Code complexity level (beginner/intermediate/advanced)",
            required: false,
          },
        ],
      },
      {
        name: "todo_summary",
        description: "Generate a summary of the current todo list",
        arguments: [],
      },
    ],
  };
});

// Handle prompt requests
server.setRequestHandler(GetPromptRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "code_review": {
      const language = args?.language || "general";
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Please review this ${language} code using the following checklist:

1. Code Quality
   - Is the code readable and well-formatted?
   - Are variable and function names descriptive?
   - Is there adequate commenting?

2. Functionality
   - Does the code accomplish its intended purpose?
   - Are there any logical errors?
   - Are edge cases handled?

3. Performance
   - Are there any obvious performance issues?
   - Can any operations be optimized?

4. Security
   - Are there any security vulnerabilities?
   - Is user input properly validated?

5. Best Practices
   - Does it follow ${language} best practices?
   - Is error handling appropriate?
   - Are there any code smells?

Please provide specific feedback for each category.`,
            },
          },
        ],
      };
    }

    case "explain_code": {
      const complexity = args?.complexity || "intermediate";
      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Please explain this code for a ${complexity} level programmer:

1. Overview: What does this code do?
2. Key Components: What are the main parts?
3. Flow: How does the execution flow?
4. Important Concepts: What concepts should the reader understand?
5. Potential Improvements: What could be enhanced?

Keep the explanation appropriate for ${complexity} level understanding.`,
            },
          },
        ],
      };
    }

    case "todo_summary": {
      const completed = todos.filter((t) => t.completed).length;
      const pending = todos.filter((t) => !t.completed).length;

      return {
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: `Here's the current todo list status:

Total Tasks: ${todos.length}
Completed: ${completed}
Pending: ${pending}

Pending Tasks:
${todos
  .filter((t) => !t.completed)
  .map((t) => `- ${t.title}`)
  .join("\n")}

Completed Tasks:
${todos
  .filter((t) => t.completed)
  .map((t) => `- ${t.title}`)
  .join("\n")}

Please help me prioritize or organize these tasks.`,
            },
          },
        ],
      };
    }

    default:
      throw new Error(`Unknown prompt: ${name}`);
  }
});

/**
 * Start the server
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP Test Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
