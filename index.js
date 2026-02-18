// ============================================
// My First MCP Server - Weather Tools
// ============================================
// This server provides two tools for Claude Code:
// 1. get_weather - Get current weather for a city
// 2. get_weather_advice - Get weather-based advice
// ============================================

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// --------------------------------------------
// Helper: Fetch weather data from wttr.in API
// --------------------------------------------
// This function calls the free wttr.in weather API
// and returns the parsed JSON response
async function fetchWeather(city) {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  return response.json();
}

// --------------------------------------------
// Create the MCP Server
// --------------------------------------------
// The server is the main object that holds our tools
// and handles communication with Claude Code
const server = new McpServer({
  name: "weather-server",
  version: "1.0.0",
});

// --------------------------------------------
// Tool 1: get_weather
// --------------------------------------------
// Returns current weather conditions for a city
// including temperature, feels like, humidity, and description
server.tool(
  // Tool name - this is what Claude Code will call
  "get_weather",

  // Tool description - helps Claude understand when to use it
  "Get current weather for a city including temperature, humidity, and conditions",

  // Input schema - defines what parameters the tool accepts (using Zod)
  {
    city: z.string().describe("The city name to get weather for (e.g., 'London' or 'New York')"),
  },

  // Handler function - runs when the tool is called
  async ({ city }) => {
    // Validate input
    if (!city || city.trim() === "") {
      return {
        content: [
          {
            type: "text",
            text: "Error: Please provide a city name",
          },
        ],
      };
    }

    try {
      // Fetch weather data from API
      const data = await fetchWeather(city);

      // Extract current conditions from response
      // The API returns current_condition as an array, we want the first item
      const current = data.current_condition[0];

      // Build the weather report
      const weather = {
        city: city,
        temperature_f: current.temp_F,
        feels_like_f: current.FeelsLikeF,
        humidity: current.humidity + "%",
        description: current.weatherDesc[0].value,
      };

      // Return formatted response
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(weather, null, 2),
          },
        ],
      };
    } catch (error) {
      // Handle any errors (network issues, invalid city, etc.)
      return {
        content: [
          {
            type: "text",
            text: `Error fetching weather for "${city}": ${error.message}`,
          },
        ],
      };
    }
  }
);

// --------------------------------------------
// Tool 2: get_weather_advice
// --------------------------------------------
// Returns practical advice based on current weather
server.tool(
  "get_weather_advice",
  "Get practical advice based on current weather conditions in a city",
  // Input schema using Zod
  {
    city: z.string().describe("The city name to get weather advice for"),
  },
  async ({ city }) => {
    // Validate input
    if (!city || city.trim() === "") {
      return {
        content: [
          {
            type: "text",
            text: "Error: Please provide a city name",
          },
        ],
      };
    }

    try {
      // Fetch weather data
      const data = await fetchWeather(city);
      const current = data.current_condition[0];

      // Get temperature and weather description
      const tempF = parseInt(current.temp_F);
      const description = current.weatherDesc[0].value.toLowerCase();

      // Build advice based on conditions
      const advice = [];

      // Temperature-based advice
      if (tempF > 90) {
        advice.push("🔥 It's very hot! Stay hydrated and avoid prolonged sun exposure.");
      } else if (tempF > 80) {
        advice.push("☀️ It's warm outside. Light clothing recommended.");
      } else if (tempF < 32) {
        advice.push("🥶 It's freezing! Bundle up with heavy winter clothing.");
      } else if (tempF < 50) {
        advice.push("🧥 It's cold. Wear warm clothing and consider layers.");
      } else {
        advice.push("👍 Temperature is pleasant.");
      }

      // Weather condition-based advice
      if (description.includes("rain") || description.includes("drizzle") || description.includes("shower")) {
        advice.push("🌧️ Rain expected. Bring an umbrella!");
      }
      if (description.includes("snow") || description.includes("sleet") || description.includes("blizzard")) {
        advice.push("❄️ Snow conditions. Use caution when traveling and wear appropriate footwear.");
      }
      if (description.includes("thunder") || description.includes("storm")) {
        advice.push("⛈️ Storms possible. Consider staying indoors if possible.");
      }
      if (description.includes("fog") || description.includes("mist")) {
        advice.push("🌫️ Low visibility. Drive carefully.");
      }
      if (description.includes("wind") || description.includes("gust")) {
        advice.push("💨 Windy conditions. Secure loose items outdoors.");
      }

      // Format the response
      const result = {
        city: city,
        current_temp_f: tempF,
        conditions: current.weatherDesc[0].value,
        advice: advice,
      };

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error fetching weather advice for "${city}": ${error.message}`,
          },
        ],
      };
    }
  }
);

// --------------------------------------------
// Start the Server
// --------------------------------------------
// StdioServerTransport allows Claude Code to communicate
// with this server through standard input/output
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Weather MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
