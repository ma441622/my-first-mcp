## What I built

Weather MCP is a server to give you current weather information for cities available in the wttr.in API. I included two tools, one which gives you full information of the weather and another that gives you advice based on that information. I designed it for efficiency, but also simplicity in it's statements so that users don't have to do much to find the information- it's stated boldly. It includes error handling and input validation, in the case of a missing city.

## How Claude Code Helped

Claude Code helped to make the basis of the server and fix bug issues I encountered. The prompts I used were:

        1. 'Create a simple MCP server for Claude Code.

        The server should have two tools:

        1. get_weather
        - Accepts: city (string)
        - Fetches current weather from
        https://wttr.in/{city}?format=j1
        - Returns:
        - temperature (F)
        - feels like (F)
        - humidity
        - weather description

        2. get_weather_advice
        - Accepts: city (string)
        - Fetches the same API
        - Returns:
        - Short advice based on temperature and weather
        condition
        - Examples:
        - If over 90°F: warn about heat
        - If under 50°F: suggest warm clothing
        - If raining: suggest umbrella
        - If snowing: suggest caution'


        2. 'fix the index.js so it's not missing the required city
        parameter'


## Debugging Journey
I encountered problems connecting to the MCP server and also with the server returning invalid prompts regarding required missing city parameters.

In debugging, I had to create a new folder with new files in order to have my Claude connected to the correct files in the correct folder.

In the beginning, I was using a raw JSON Schema object, but the MCP SDK version required Zod schemas. After installing Zod and taking advice from Claude on how to integrate it using `z.object({ city: z.string() })`, the issue was resolved. In this I also had to re-add the MCP server, so Claude could reupload the schema.

## How MCP Works

Model Context Protocol (MCP) is an open source that allows AI tools to connect to external data sources. Rather than doing connections for every new application, MCP is a universal connector in allowing AI to access data and tools. When prompted the AI finds the right MCP tool, sends a request ot the server, the server runs the code, returns data, and the AI makes the date readable.

## What I Would Do Differently

I would start with ZOD schemas after learning about it through Claude, and learn to use Claude in it's intended directory or it can cause problems when interacting with files.