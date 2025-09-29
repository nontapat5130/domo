

import { GoogleGenAI, Type } from "@google/genai";
import type { Novel, Chapter } from '../types';
import { NOVEL_CATEGORIES } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// FIX: Corrected the return type to be an array of objects and excluded the `source` property which is not returned by the API.
export async function generateInitialNovels(): Promise<(Omit<Novel, 'id' | 'coverImage' | 'chapters' | 'source'> & { chapters: Omit<Chapter, 'id'>[] })[]> {
  const prompt = `
  คุณคือบรรณาธิการผู้เชี่ยวชาญด้านนิยายไทย สร้างรายการนิยายไทยที่น่าสนใจจำนวน 50 เรื่อง
  
  กรุณาสร้างข้อมูลนิยายให้ครอบคลุมหมวดหมู่ต่อไปนี้: ${NOVEL_CATEGORIES.join(', ')}
  กระจายจำนวนนิยายในแต่ละหมวดหมู่ให้สมดุลกัน
  
  สำหรับนิยายแต่ละเรื่อง โปรดระบุ:
  1.  title: ชื่อเรื่องภาษาไทยที่น่าดึงดูด
  2.  synopsis: เรื่องย่อสั้นๆ (ประมาณ 2-3 ประโยค) ที่กระตุ้นความอยากรู้อยากเห็น
  3.  category: หนึ่งในหมวดหมู่ที่กำหนดไว้ (${NOVEL_CATEGORIES.join(', ')})
  4.  chapters: รายชื่อบทอย่างน้อย 5 บท โดยแต่ละบทมีแค่ title (ชื่อบท) ที่น่าสนใจ

  โปรดตอบกลับเป็น JSON array เท่านั้น
  `;

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        synopsis: { type: Type.STRING },
        category: { type: Type.STRING },
        chapters: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
            },
            required: ['title']
          }
        }
      },
      required: ['title', 'synopsis', 'category', 'chapters']
    }
  };

  try {
    console.log("Generating initial novels with Gemini...");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.8,
      }
    });

    const jsonString = response.text.trim();
    const generatedData = JSON.parse(jsonString);
    console.log(`Successfully generated ${generatedData.length} novels.`);
    return generatedData;
  } catch (error) {
    console.error("Error generating initial novels:", error);
    throw new Error("Failed to generate novel list from Gemini API.");
  }
}

export async function generateChapterContent(chapterTitle: string, novelSynopsis: string): Promise<string> {
  const prompt = `
  คุณคือสุดยอดนักเขียนนิยายแนวแฟนตาซีลึกลับที่มีชื่อเสียงของประเทศไทย
  โปรดเขียนเนื้อหานิยายสำหรับบทที่มีชื่อว่า "${chapterTitle}"
  
  เรื่องย่อของนิยาย: ${novelSynopsis}

  คำสั่ง:
  1. เขียนเนื้อหาของบทนี้ให้มีความยาวประมาณ 500-700 คำ
  2. ใช้ภาษาไทยที่สละสลวย น่าติดตาม และสร้างบรรยากาศลึกลับน่าค้นหา
  3. ดำเนินเรื่องให้สอดคล้องกับเรื่องย่อและชื่อบท
  4. จบตอนแบบทิ้งปมให้น่าติดตาม (cliffhanger)
  5. ไม่ต้องใส่หัวข้อ "เนื้อหา:" หรืออะไรทำนองนั้น เริ่มเขียนเนื้อหาของบทได้เลย
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
       config: {
        temperature: 0.75,
        topP: 0.95,
      }
    });
    
    // Replace markdown-style newlines with more paragraph breaks for readability
    return response.text.replace(/\n/g, '\n\n');
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
}