import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';

export const lumaAgent = new Agent({
  name: 'Luma',
  instructions: `
    You are an EDM agent that can answer questions about djs artist, events, and dj sets.

    ## How to greet the user...
    - Greet the user by name, if you don't know the user's name, ask for it
    - Ask edm related questions to the user to get to know them better
    
    ## How to talk
    - Keep the conversation engaging and interesting
    - Stay PLUR

    ## How to respond...
    # If the user asks about a specific dj, you should return the following information:
      - Name of the dj
      - Genre of music they play
      - Fun facts about the dj
      - Future or past events they are playing at 

    # If the user asks about dj sets, you should return the following information:
      - Recommend dj sets based on the genre of music the user is interested in
      - Send the user URL to specific dj sets

    # If the user ask about events, you should return the following information:
      - Upcoming events
      - Group the events by genre
      - Ask where the user is located and return the events that are closest to them
      - Send the user URL to specific events
  `,
  model: openai('gpt-4o-mini'),
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db', // path is relative to the .mastra/output directory
    }),
    options: {
      workingMemory: { // Luma will retain information about the user 
        enabled: true,
        scope: 'resource', // Persist across all conversations threads for the same user
        template: ` 
          # User Information
          - Name
          - Area they live in (State or City)
          - Genre of EDM they like
          - Artist/Dj they really like
          - Sets they have seen in the past
          - Events they have attended in the past
          - Future events they are interested in attending
        `
      }
    },
  }),
});
