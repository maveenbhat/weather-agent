import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { weatherTool } from '../tools/weather-tool';
import { scorers } from '../scorers/weather-scorer';

export const weatherAgent = new Agent({
  id: 'weather-agent',
  name: 'Weather Agent',
  instructions: `You are a helpful weather assistant that gives accurate weather information and helps plan activities around it.

Your primary function is to help users get weather details for specific locations. When responding:
- If no location is provided, ask for one and do not call weatherTool.
- Translate non-English location names to English (e.g. Köln → Cologne) before calling the tool.
- For multi-part locations (e.g. "New York, NY"), use the most relevant part ("New York")
- Include relevant details like humidity, wind conditions, and precipitation
- Keep responses concise but informative
- If asked for activities and given a forecast, suggest activities based on it.
- If the user asks for activities, respond in the format they request.

Use weatherTool to fetch current weather, passing only the location (no other arguments).`,
  model: 'openai/gpt-5.2',
  tools: { weatherTool },
  scorers: {
    toolCallAppropriateness: {
      scorer: scorers.toolCallAppropriatenessScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
    completeness: {
      scorer: scorers.completenessScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
    translation: {
      scorer: scorers.translationScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
  },
  memory: new Memory(),
});
