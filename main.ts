// Funniest excuse for sleeping through your alarm — one muttered line.
// Drafts scored humor / believability / clarity (each /10, total /30):
//  1. "I heard it, I swear — I just thought it was my dream's fire drill, so I evacuated deeper under the blanket." 8/7/9=24
//  2. "My alarm rang at seven, but in my dream I was already at work being praised for arriving early, so I stayed to accept the award." 8/6/8=22
//  3. "Sorry, my cat sat on my phone, muted the alarm, and then looked me dead in the eye like she'd done me a favor." 7/8/9=24
//  4. "I did wake up — I just negotiated with the snooze button in my sleep and it won on a technicality." 7/7/8=22
//  5. "I didn't oversleep, I woke up, checked the time in my dream, saw 6:59, and politely waited for the real me to handle it." 9/7/9=25
//  6. "My alarm went off, I answered it like a phone call, said 'wrong number,' and hung up on myself." 8/6/9=23
//  7. "I set two alarms, but they apparently formed a union and both demanded the morning off." 7/5/8=20
//  8. "I heard the alarm through the wall and assumed my neighbour was finally learning discipline, not me." 7/7/8=22
//  9. "I didn't ignore the alarm — I dreamed I got up, showered, and made it to work early, so I stayed asleep to enjoy being punctual." 9/8/10=27
// 10. "The alarm rang, I rolled over to silence it, and my blanket filed a restraining order against mornings." 6/5/7=18
// Winner #9 (shipped): universally relatable false-morning dream, concrete believable
// details (showered, work early), clear in one read, punchline "enjoy being
// punctual" lands last. Target 110-160 chars, one sentence, half-asleep mutter.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "I didn't ignore the alarm — I dreamed I got up, showered, and made it to work early, so I stayed asleep to enjoy being punctual.";

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`invalid line: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(line);
console.log(`${line.length} chars -> ${outPath}`);
