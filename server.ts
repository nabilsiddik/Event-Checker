import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import z from "zod";

// Crate mcp server
const server = new McpServer({
    name: "Nabil's Calendar",
    version: "1.0.0"
})

// Get calendar data by date
const getMyCalanderDataBydate = (date) => {
    
}

// Add tools to server
server.tool(
    "getMyCalendarDataByDate",
    "I want to get my google calendar data by date", 
    {
        date: z.string().refine((val) => !isNaN(Date.parse(val)),{
            message: 'Invalid date format. PLease provide a valid date string.'
        })
    },
    async({date}) => {
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify(await getMyCalanderDataBydate(date))
                }
            ]
        }
    }
)