import Replicate from "replicate";
import {NextResponse} from "next/server";

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN
})

interface RequestBody {
    prompt: string;
}

export async function POST(req: Request) {
    try {
        const body: RequestBody = await req.json();
        const {prompt} = body;
        if (!prompt) {
            return NextResponse.json({error: "prompt is required!"}, {status: 400})
        }
        const output = await replicate.run("ibm-granite/granite-3.3-8b-instruct", {
            input: {
                prompt: prompt,
                max_tokens: 15000,
                temperature: 0.6,
            }
        })

        const combinedOutput = Array.isArray(output) ? output.join('') : String(output);

        console.log(combinedOutput)
        return NextResponse.json({combinedOutput});
    } catch (error) {
        console.error("Error Calling Replicate API : " + error);
        return NextResponse.json({error: "Failed to generate response"}, {status: 500})

    }
}