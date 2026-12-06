const root = "/gosleep/guides/";
const store = "https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137";
const appleMic = "https://support.apple.com/en-us/101600";
const overview = `<p>Read the <a href="${root}night-sounds/">night sounds guide</a> for an introduction to the sound categories.</p>`;
const support = `<a href="/gosleep/support/">Go Sleep support</a>`;

export const gosleepGuides = [
  {
    slug: "record-sleep-talking-iphone",
    title: "How to Record Sleep Talking on Your iPhone",
    description:
      "Record possible sleep talking on your iPhone, check your setup before bed, and review short clips without mistaking every voice for your own.",
    steps: [
      {
        title: "Choose continuous audio or selected event clips",
        body: `<p>You can capture possible sleep talking by starting a recording before bed and leaving the microphone uncovered. Choose a basic audio recorder for continuous audio, or a sleep sound app for selected events.</p><p>Open Voice Memos, tap Record, and make a short test from your usual sleeping position. Stop and replay it before attempting a longer recording. Audio playback from another app can stop Voice Memos recording. Check its iCloud setting if you do not want recordings synced to other devices. See <a href="https://support.apple.com/en-gb/guide/iphone/iph4d2a39a3b/ios">Apple’s recording instructions</a>.</p>`,
      },
      {
        title: "Set up Go Sleep before bed",
        body: `<p>Go Sleep identifies speech-like events as possible sleep talking and saves short playable clips. It does not transcribe what you say. Start a session before bed, then review detected events after waking. A label is a suggestion to investigate, rather than proof that you spoke while asleep. See the <a href="${store}">published app features</a>.</p><p>Place the phone on a stable bedside surface and keep its microphone clear of bedding. If charging, keep the phone and charger ventilated. Apple advises against placing a powered device under a pillow or blanket. Follow <a href="https://support.apple.com/guide/iphone/important-safety-information-iph301fc905/ios">Apple’s safety guidance</a>.</p>`,
      },
      {
        title: "Review what the recording actually captured",
        body: `<p>Let everyone sharing the room know you intend to record. Replay each clip before drawing a conclusion: a voice at 3:10 a.m. could be yours, your partner’s, or a television. Do not treat an uncertain voice as a reliable transcript or identification of the speaker.</p><p>If nothing appears, check microphone permission and confirm that you started a session. Test microphone audibility separately with Voice Memos. An event recorder may not keep an ordinary test sentence, so that test does not establish event-detection accuracy.</p><p>Continue with <a href="${root}no-sleep-recordings/">the missing-recordings checklist</a> or <a href="${root}partner-snoring-recordings/">the shared-bedroom guide</a>.</p>${overview}`,
      },
    ],
  },
  {
    slug: "no-sleep-recordings",
    title: "No Sleep Recordings in the Morning? Check These Things First",
    description:
      "No clips after an overnight recording? Separate a missing session, a microphone problem, and a session with no detected events before trying again.",
    steps: [
      {
        title: "Check whether a session exists",
        body: `<p>No playable clips do not necessarily mean your recorder failed. First check whether a session was saved, whether it covered the expected time, and whether the app detected any events.</p><p>Open the night you intended to record. If there is no session, confirm that recording actually started before bed. If a session exists, compare its start and end times with your expected period. A session ending at 1 a.m. cannot describe sounds made at 5 a.m.</p>`,
      },
      {
        title: "Check microphone permission and audibility",
        body: `<p>Open iPhone Settings, then Privacy &amp; Security, then Microphone. Check whether the recorder has access. If the app is missing, open it and try starting a recording to request permission.</p><p>Test with Voice Memos: record yourself speaking toward the bottom of the phone, stop, and listen back. If your voice is unclear, follow <a href="${appleMic}">Apple’s microphone troubleshooting steps</a>. This checks microphone audibility, not whether a sound classifier will save a particular sentence.</p>`,
      },
      {
        title: "Separate detection from recording",
        body: `<p>Go Sleep keeps detected event clips rather than an all-night raw recording. A session without clips does not provide a recording of every quiet moment, and cannot prove that no snoring or speech occurred. See the <a href="${store}">app’s recording description</a>.</p><p>If you can see an event but cannot play its clip, treat that as a different problem. Check the retention options currently available in the app: a saved report does not necessarily mean every original clip is still retained. Do not delete the app as your first troubleshooting step; preserve useful reports and recordings.</p>`,
      },
      {
        title: "Make the next attempt easier to interpret",
        body: `<p>Keep the microphone uncovered. Note calls, audio playback, or other interruptions around the time recording stopped. Change one setup detail at a time so you can identify what helped.</p><p>If the problem repeats, contact ${support} with your app version, iOS version, expected recording period, and what the saved session shows. Start with a written description rather than private bedroom audio.</p><p>For your next session, use the <a href="${root}record-sleep-talking-iphone/">before-bed recording guide</a>.</p>${overview}`,
      },
    ],
  },
  {
    slug: "partner-snoring-recordings",
    title: "Can a Snore Recorder Tell Whether It Was You or Your Partner?",
    description:
      "A bedside recording can capture both sleepers. Review uncertain clips and improve your setup without treating loudness as proof of identity.",
    steps: [
      {
        title: "Treat an uncertain clip as a room sound",
        body: `<p>A bedside microphone can capture sounds from anyone in the room. Do not assume that a clip labelled as snoring belongs to the person who owns the phone.</p><p>Go Sleep’s <a href="${store}">public description</a> covers sound categories, but does not promise identification of individual sleepers. Keep uncertain recordings separate in your own notes until you have enough context.</p>`,
      },
      {
        title: "Agree on the recording setup",
        body: `<p>Tell your partner what you want to record and how you will use it. Agree to listen together before sharing clips. Place the phone on your side of the bed with the microphone uncovered. This makes the setup more consistent, but does not isolate your sounds.</p><p>Listen to the full audible event rather than judging only the label. Note whether someone was awake, a television was playing, or a pet was nearby. A louder sound may be closer to the phone, but distance, head position, bedding, and room reflections can all affect what the microphone captures. Loudness alone is not an identity check.</p>`,
      },
      {
        title: "Compare nights without claiming certainty",
        body: `<p>A night when you naturally sleep alone can provide additional context. Keep phone placement similar and note the room conditions. Differences are observations, not proof that one person caused every event.</p><p>For example, a loud clip recorded between two sleepers could belong to either person. Write “source uncertain” in your own notes rather than assigning it. Do not combine two phones’ recordings into a person-specific score unless an app explicitly supports and validates that process.</p>`,
      },
      {
        title: "Use symptoms rather than attribution to seek help",
        body: `<p>If your concern is breathing pauses, gasping, or persistent daytime sleepiness, discuss those symptoms with a healthcare professional rather than waiting for perfect sound attribution. The <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms">NHLBI describes symptoms associated with sleep apnea</a>.</p><p>Read <a href="${root}snoring-score-sleep-apnea/">what a snoring score can and cannot tell you</a>, and review the <a href="/gosleep/privacy/">privacy policy</a> before sharing recordings.</p>${overview}`,
      },
    ],
  },
  {
    slug: "snoring-score-sleep-apnea",
    title: "Does a High Snoring Score Mean Sleep Apnea?",
    description:
      "A snoring score cannot diagnose or rule out sleep apnea. Learn what audio trends can show, what they miss, and what to discuss with a clinician.",
    steps: [
      {
        title: "Keep sound trends separate from diagnosis",
        body: `<p>A high snoring score does not diagnose sleep apnea, and a low score does not rule it out. A sound-based trend and a clinical assessment answer different questions.</p><p>Go Sleep describes Snore Load as non-diagnostic wellness information. Use it to review recorded sound patterns, rather than converting it into a medical severity level. See the <a href="${store}">published app description</a>.</p>`,
      },
      {
        title: "Check whether the nights are comparable",
        body: `<p>Before comparing nights, check whether recordings covered similar periods and whether the room setup changed. Different phone placement or an incomplete session can make a comparison harder to interpret.</p><p>A low score from a short recording should not reassure you about the unrecorded part of the night. A loud clip alone cannot establish how breathing behaved throughout sleep. If the recording is incomplete, start with the <a href="${root}no-sleep-recordings/">recording checklist</a>.</p>`,
      },
      {
        title: "Discuss persistent symptoms with a clinician",
        body: `<p>The NHLBI lists breathing that stops and starts, frequent loud snoring, gasping, and daytime sleepiness among symptoms associated with sleep apnea. These are reasons to discuss concerns with a healthcare professional, rather than an app-based diagnosis. Read the <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms">NHLBI symptoms guidance</a>.</p><p>Diagnosis involves clinical evaluation and may include a sleep study. A bedside audio clip does not replace that process. See the <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis">NHLBI diagnosis guidance</a>.</p>`,
      },
      {
        title: "Prepare useful observations",
        body: `<p>Write down dates, symptoms, observations from your partner, and whether a recording was incomplete. If a clip seems relevant, ask the clinician whether it would be useful to review.</p><p>Do not start, stop, or adjust prescribed treatment based on a snoring score. You do not need to wait for a higher score before discussing persistent symptoms. Use your report as context for a conversation, rather than a diagnosis.</p>${overview}`,
      },
    ],
  },
];
