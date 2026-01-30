import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { message, contentType } = body;

        if (!message) {
            return NextResponse.json(
                { success: false, error: "Message is required" },
                { status: 400 }
            );
        }

        // n8n webhook URL
        const webhookUrl = process.env.N8N_WEBHOOK_URL ||
            "https://main-production-8440.up.railway.app/webhook/content-maker";

        // Prepare payload for n8n
        const payload = {
            chatInput: message,
            contentType: contentType || "free_form",
        };

        console.log("Sending to n8n:", webhookUrl, payload);

        // Call n8n webhook with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 120000); // 120s timeout for AI

        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        // Get response text first for debugging
        const responseText = await response.text();
        console.log("n8n response status:", response.status);
        console.log("n8n response:", responseText);

        // Check for n8n-specific errors in the response body
        if (responseText.includes("No Respond to Webhook node")) {
            return NextResponse.json({
                success: false,
                error: "n8n workflow configuration error: The 'Respond to Webhook' node is not connected. Please open n8n and connect the nodes properly.",
            }, { status: 500 });
        }

        if (!response.ok) {
            let errorDetail = responseText;
            try {
                const errorJson = JSON.parse(responseText);
                errorDetail = errorJson.message || errorJson.error || responseText;
            } catch {
                // Keep as text
            }
            throw new Error(`n8n error (${response.status}): ${errorDetail}`);
        }

        // Parse the successful response
        let data;
        try {
            data = JSON.parse(responseText);
        } catch {
            // If not JSON, use as raw text
            data = { output: responseText };
        }

        console.log("Parsed data:", JSON.stringify(data, null, 2));

        // Handle different response formats from n8n Agent
        let output = "";

        if (Array.isArray(data)) {
            // n8n returns array of items
            const firstItem = data[0];
            if (firstItem) {
                // Agent node typically outputs in these fields
                output = firstItem.output ||
                    firstItem.text ||
                    firstItem.response ||
                    firstItem.content ||
                    firstItem.message ||
                    (firstItem.json && (firstItem.json.output || firstItem.json.text || firstItem.json.response)) ||
                    JSON.stringify(firstItem);
            }
        } else if (typeof data === "object" && data !== null) {
            // Single object response
            output = data.output ||
                data.text ||
                data.response ||
                data.content ||
                data.message ||
                (data.result && typeof data.result === "string" ? data.result : null) ||
                JSON.stringify(data);
        } else if (typeof data === "string") {
            output = data;
        }

        // Clean up output if it's stringified JSON
        if (output.startsWith("{") && output.endsWith("}")) {
            try {
                const parsed = JSON.parse(output);
                output = parsed.output || parsed.text || parsed.response || output;
            } catch {
                // Keep as is
            }
        }

        // If output is still empty or just "output":"", return a helpful message
        if (!output || output === '{"output":""}' || output === '""') {
            output = "I received your message but couldn't generate a response. This might be because:\n\n1. The n8n workflow needs to be reconfigured\n2. The Groq API key might be invalid\n3. The AI model selection might be incorrect\n\nPlease check the n8n execution logs for details.";
        }

        return NextResponse.json({
            success: true,
            data: {
                output,
                timestamp: new Date().toISOString(),
            },
        });
    } catch (error) {
        console.error("Chat API error:", error);

        let errorMessage = "Failed to connect to content generation service";

        if (error instanceof Error) {
            if (error.name === "AbortError") {
                errorMessage = "Request timed out. The AI is taking too long to respond.";
            } else {
                errorMessage = error.message;
            }
        }

        return NextResponse.json(
            { success: false, error: errorMessage },
            { status: 500 }
        );
    }
}
