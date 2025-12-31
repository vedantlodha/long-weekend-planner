import Anthropic from '@anthropic-ai/sdk';
import { writeFileSync } from 'fs';
import { format } from 'date-fns';
import { INDIAN_HOLIDAYS_2026 } from '../src/data/holidays-2026';
import { findLongWeekends } from '../src/utils/longWeekendFinder';
import { LongWeekend, Destination } from '../src/types';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const client = new Anthropic({
  apiKey: process.env.VITE_ANTHROPIC_API_KEY || ''
});

/**
 * Generate destination suggestions for a long weekend using Claude API
 */
async function generateDestinationSuggestions(
  longWeekend: LongWeekend
): Promise<Destination[]> {
  const startDate = new Date(longWeekend.startDate);
  const monthYear = format(startDate, 'MMMM yyyy');
  const holidayNames = longWeekend.holidays.map(h => h.name).join(', ');

  const prompt = `You are a travel expert for India. Suggest 4-5 ideal travel destinations for a ${longWeekend.totalDays}-day trip during ${monthYear} (${longWeekend.season} season).

Trip Details:
- Duration: ${longWeekend.totalDays} days
- Season: ${longWeekend.season}
- Time of year: ${monthYear}
- Occasion: ${holidayNames}

Please suggest diverse destinations across India that are:
1. Ideal for the season/weather during this time
2. Suitable for ${longWeekend.totalDays} days
3. Include different budget ranges (budget, moderate, luxury)
4. Consider cultural events/festivals during this period
5. Provide a mix of destination types (beach, mountains, heritage, adventure, etc.)

For each destination, provide:
- Name and state
- Brief description (2-3 sentences max)
- Top 3-4 highlights
- Ideal for (e.g., couples, families, solo travelers, adventure seekers)
- Budget category (budget/moderate/luxury)
- Approximate travel time from major cities (Delhi/Mumbai/Bangalore)

IMPORTANT: Format your response as a valid JSON array ONLY, with no additional text. Use this exact structure:
[{
  "name": "destination name",
  "state": "state name",
  "description": "brief description",
  "highlights": ["highlight1", "highlight2", "highlight3"],
  "idealFor": ["couples", "families"],
  "budget": "moderate",
  "travelTime": "2-3 hours from Delhi"
}]`;

  console.log(`\nGenerating destinations for ${longWeekend.id}...`);
  console.log(`  ${holidayNames} | ${longWeekend.totalDays} days | ${longWeekend.season}`);

  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type');
    }

    const responseText = content.text;
    const destinations = parseDestinations(responseText);

    console.log(`  ✓ Generated ${destinations.length} destinations`);

    return destinations;
  } catch (error) {
    console.error(`  ✗ Error generating destinations:`, error);
    return [];
  }
}

/**
 * Parse destinations from Claude's response
 */
function parseDestinations(response: string): Destination[] {
  try {
    // Try to extract JSON array from response
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return Array.isArray(parsed) ? parsed : [];
    }

    // If no JSON found, try parsing the whole response
    const parsed = JSON.parse(response);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to parse AI response:', error);
    console.error('Response was:', response);
    return [];
  }
}

/**
 * Main function to generate all destinations
 */
async function generateAllDestinations() {
  console.log('🚀 Starting destination generation...\n');

  // Find all long weekends
  const minDays = 4;
  const maxLeaveDays = 2;
  console.log(`Finding long weekends (min ${minDays} days, max ${maxLeaveDays} leave days)...`);

  const longWeekends = findLongWeekends(INDIAN_HOLIDAYS_2026, minDays, maxLeaveDays);
  console.log(`Found ${longWeekends.length} long weekend opportunities\n`);

  if (longWeekends.length === 0) {
    console.log('No long weekends found. Exiting...');
    return;
  }

  const enriched: LongWeekend[] = [];

  for (let i = 0; i < longWeekends.length; i++) {
    const weekend = longWeekends[i];
    console.log(`[${i + 1}/${longWeekends.length}] Processing: ${weekend.holidays.map(h => h.name).join(', ')}`);

    const destinations = await generateDestinationSuggestions(weekend);

    enriched.push({
      ...weekend,
      destinations
    });

    // Rate limiting: wait 2 seconds between requests to avoid hitting API limits
    if (i < longWeekends.length - 1) {
      console.log('  ⏳ Waiting 2 seconds...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  // Save to JSON file
  const outputPath = './src/data/enriched-weekends.json';
  writeFileSync(outputPath, JSON.stringify(enriched, null, 2));

  console.log(`\n✅ Success! Generated destinations for ${enriched.length} long weekends`);
  console.log(`📁 Saved to: ${outputPath}`);
  console.log('\nSummary:');
  enriched.forEach((lw, idx) => {
    console.log(`  ${idx + 1}. ${lw.holidays.map(h => h.name).join(', ')} - ${lw.destinations?.length || 0} destinations`);
  });
}

// Run the script
generateAllDestinations()
  .then(() => {
    console.log('\n🎉 All done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Error:', error);
    process.exit(1);
  });
