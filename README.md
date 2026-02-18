## Weather MCP Server

This MCP server relays real time weather information and advice for any city in the wttr.in API. It includes two tools:

'get_weather' - Returns the actual temperature and feels like temperature in fahrenheit, the conditions, and the humidity percentage.
'get_weather_advice" - Returns the temperature, the conditions, and gives you advice based on the current weather.

This server is useful because it returns real-time information that people can use to make decisions for the day. The weather can determine when you leave, how you dress, how you're feeling, etc. Not only do they get the discrete data, but advice on how to prepare for the weather.

## Installation

1. Install dependencies
npm install

2. Test that it runs without errors
node index.js

3. Add the MCP server in terminal:
   claude mcp add --transport stdio weather-mcp -- node "FULL_PATH_TO/index.js"

3. Restart Claude Code and run:
   /mcp

## Usage Examples

- Use get_weather for Orlando
- Use get_weather_advice for Atlanta
- What’s the weather in Boston?

## Limitations

- Depends on information from the API.
- If the API breaks so does the server.