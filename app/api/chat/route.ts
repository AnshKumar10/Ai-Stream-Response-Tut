import Groq from "groq-sdk";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    const response = await client.chat.completions.create({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
    });

    return Response.json(
      {
        response: response.choices[0].message.content,
      },
      {
        status: 200,
        statusText: "Successful",
      }
    );
  } catch (error) {
    return Response.json(
      {
        error: error,
      },
      {
        status: 500,
        statusText: "Failed to get open ai response",
      }
    );
  }
}
