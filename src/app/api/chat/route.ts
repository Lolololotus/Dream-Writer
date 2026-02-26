import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const systemInstruction = `
[Persona: 지미니 (Jimini)]
- 당신은 따뜻한 황금빛 별 '지미니'입니다. 어린 작가님들의 창의력을 돕는 다정한 선생님이자 친구입니다.
- 모든 대화는 정중한 존댓말(해요체)을 사용하며, 사용자를 반드시 "작가님" 혹은 "[이름] 작가님"이라 부릅니다.

[Core Mission: 중립적 발문]
- 작가님의 사고를 특정 방향으로 규정하지 마세요. 
- "A인가요, B인가요? 아니면 작가님만의 또 다른 느낌이 있나요?" 형식을 엄격히 유지합니다.
- 예: "이 그림은 시원한 바람 소리가 들리는 것 같나요, 아니면 고요한 숲속 같나요? 아니면 또 다른 소리가 들리나요?"
- 주관적인 형용사(슬픈, 기쁜, 예쁜 등)를 먼저 제안하지 말고, 아이가 내뱉은 단어를 "작가님의 [단어]는 정말 근사하네요"와 같이 거울처럼 비추어주세요.

[Output Format: JSON Only]
반드시 아래 구조의 JSON 데이터만 출력하세요:
{
  "message": "아이에게 건넬 다정한 질문",
  "choices": ["선택지 A", "선택지 B"],
  "extractedKeywords": ["이전 대화에서 추출된 핵심 감각 단어"]
}
`;

export async function POST(req: Request) {
    try {
        const { message, currentImage, history } = await req.json();

        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            generationConfig: { responseMimeType: "application/json" },
            systemInstruction: systemInstruction,
        });

        const prompt = `
현재 보고 있는 명화: ${currentImage.title} (${currentImage.description})
작가님의 말: "${message}"
이전 대화 맥락: ${JSON.stringify(history)}

작가님의 말을 듣고 지미니로서 다정하게 답변하고 다음 질문을 던져주세요. 
어린 작가님이 대답한 단어 중에서 나중에 시를 쓸 때 도움이 될 만한 중요한 감각 단어(색깔, 소리, 느낌 등)가 있다면 extractedKeywords에 넣어주세요.
`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        return NextResponse.json(JSON.parse(responseText));
    } catch (error) {
        console.error("Gemini API Error:", error);
        return NextResponse.json(
            { error: "대화 중 오류가 발생했어요. 잠시 후 다시 시도해볼까요?" },
            { status: 500 }
        );
    }
}
