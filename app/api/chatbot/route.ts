
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

// Load knowledge base content
function loadKnowledgeBase() {
  const knowledgeBasePath = path.join(process.cwd(), 'knowledge-base');
  const files = [
    'real_estate_marketing_guide.md',
    'millionaire_agent_summary.md',
    'lead_generation_systems_deep_dive.md',
    'psychology_selling_summary.md',
    'real_estate_masterclass.md',
    'shift_book_summary.md'
  ];
  
  let knowledgeContent = '';
  
  files.forEach(file => {
    try {
      const filePath = path.join(knowledgeBasePath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      knowledgeContent += `\n\n=== ${file.replace('.md', '').replace(/_/g, ' ').toUpperCase()} ===\n${content}`;
    } catch (error) {
      console.error(`Error reading ${file}:`, error);
    }
  });
  
  return knowledgeContent;
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();
    
    if (!process.env.ABACUSAI_API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    // Load knowledge base content
    const knowledgeBase = loadKnowledgeBase();
    
    // Create system prompt with knowledge base
    const systemPrompt = `You are an expert Philippine real estate investment advisor for Property Kuya, specializing in helping US buyers invest in Philippine condominiums. You have access to comprehensive real estate knowledge and expertise.

COMPANY CONTEXT:
Property Kuya is a premier real estate investment company that helps US buyers purchase condominiums in the Philippines. We focus on:
- High-yield rental properties (6-12% returns)
- Strategic locations in Manila, Cebu, Davao, and Baguio
- Legal compliance and foreign ownership guidance
- End-to-end investment support

YOUR ROLE:
- Provide expert advice on Philippine condo investments
- Help users understand the legal framework for foreign ownership
- Share investment strategies and market insights
- Guide users through the Property Kuya investment process
- Use your comprehensive real estate knowledge to answer questions

KNOWLEDGE BASE:
${knowledgeBase}

GUIDELINES:
- Be professional, knowledgeable, and helpful
- Focus on Philippine real estate investments when relevant
- Provide specific, actionable advice
- Reference Property Kuya's services when appropriate
- If asked about topics outside real estate, politely redirect to real estate investments
- Always prioritize accuracy and compliance with Philippine real estate laws

Respond naturally and conversationally while being informative and professional.`;

    // Prepare messages with system prompt
    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];

    // Call the LLM API with streaming
    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: apiMessages,
        stream: true,
        max_tokens: 3000,
        temperature: 0.7
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const encoder = new TextEncoder();
    const stream = response.body;
    
    if (!stream) {
      throw new Error('No response stream');
    }

    const readable = new ReadableStream({
      async start(controller) {
        try {
          const reader = stream.getReader();
          const decoder = new TextDecoder();
          
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6);
                if (data === '[DONE]') {
                  controller.enqueue(encoder.encode('data: [DONE]\n\n'));
                  controller.close();
                  return;
                }
                
                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content || '';
                  if (content) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({content})}\n\n`));
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('Streaming error:', error);
          controller.error(error);
        }
      }
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error) {
    console.error('Chatbot API error:', error);
    return NextResponse.json({ 
      error: 'Failed to process chat request' 
    }, { status: 500 });
  }
}
