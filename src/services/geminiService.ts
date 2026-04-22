import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface RecommendationResult {
  bandName: string;
  description: string;
  vibe: string;
  songs: { title: string; artist: string; reason: string }[];
  events: { name: string; date: string; location: string; type: 'Concert' | 'Festival' }[];
  members: { name: string; position: string; roleDescription: string }[];
  bgmVideoId: string;
  bgmSongTitle: string; // The title of the song used for BGM
  visualPrompt: string;
}

export async function getBandRecommendation(answers: {
  mood: string;
  favoriteStyle: string;
  challengeStyle: string;
  vocalStyle: string;
  instrument: string;
  timeContext: string;
  currentFavorites: string;
  extraRequests: string;
}): Promise<RecommendationResult> {
  const prompt = `당신은 세계적인 음악 큐레이터이자 밴드 전문가입니다. 사용자의 질문 답변을 바탕으로 최적의 밴드와 플레이리스트, 그리고 한국 내 공연/페스테벌 일정을 추천해주세요.

사용자 답변:
1. 현재 감정: ${answers.mood}
2. 평소 좋아하는 음악 스타일: ${answers.favoriteStyle}
3. 즐겨 듣는 노래: ${answers.currentFavorites}
4. 선호하는 보컬 스타일: ${answers.vocalStyle}
5. 선호하는 악기: ${answers.instrument}
6. 감상 시간 및 상황: ${answers.timeContext}
7. 새롭게 도전해보고 싶은 스타일: ${answers.challengeStyle}
8. 추가 요청사항: ${answers.extraRequests}

다음 JSON 형식으로 응답해주세요:
{
  "bandName": "밴드 이름",
  "description": "밴드에 대한 짧고 강렬한 소개 (한국어)",
  "vibe": "이 추천이 사용자에게 왜 완벽한지에 대한 설명 (한국어)",
  "songs": [
    { "title": "곡 제목", "artist": "아티스트", "reason": "추천 이유 (한국어)" }
  ],
  "bgmVideoId": "추천 밴드의 가장 대표적인 곡의 실제 유튜브 비디오 ID (11자리)",
  "bgmSongTitle": "추천 밴드의 대표곡 제목",
  "members": [
    { "name": "멤버 이름", "position": "포지션 (예: 보컬, 기타, 베이스, 드럼)", "roleDescription": "이 멤버의 음악적 특징이나 스타일 한줄 요약" }
  ],
  "events": [
    { "name": "공연명 또는 페스티벌명", "date": "날짜 (예: 2026.06.15)", "location": "장소", "type": "Concert 또는 Festival" }
  ],
  "visualPrompt": "이 밴드의 분위기를 나타내는 짧은 영어 묘사 (이미지 생성용)"
}

중요 지침:
1. 모든 공연 및 페스티벌 일정은 반드시 2026년 4월 이후의 실제 또는 예상되는 일정이어야 합니다.
2. songs 항목에는 추천하는 밴드의 대표곡이나 어울리는 곡을 반드시 6곡 포함해주세요.
3. bgmVideoId 항목에는 결과 화면의 배경음악으로 사용할 해당 밴드의 가장 유명한 곡의 실제 유튜브 비디오 ID(11자리 문자열)를 넣어주세요. (예: Day6 '한 페이지가 될 수 있게'라면 'vS0n7P_f_6s')
4. bgmSongTitle 항목에는 bgmVideoId에 해당하는 곡의 제목을 넣어주세요.
5. members 항목에는 해당 밴드의 주요 멤버들과 그들의 포지션 정보를 포함해주세요.
6. 한국의 유명 페스티벌(펜타포트, 그랜드 민트 페스티벌, 부산 록 페스티벌 등)을 적극 활용하세요.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text || "{}") as RecommendationResult;
}
