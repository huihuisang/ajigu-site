const root = "/gosleep/guides/";
const store = "https://apps.apple.com/us/app/go-sleep-snore-recorder/id6799618137";
const appleMic = "https://support.apple.com/en-us/101600";
const overview = `<p>Read the <a href="${root}night-sounds/">night sounds guide</a> for an introduction to the sound categories.</p>`;
const support = `<a href="/gosleep/support/">Go Sleep support</a>`;

export const gosleepGuides = [
  {
    slug: "record-sleep-talking-iphone",
    updated: "2026-12-09",
    title: "How to Record Sleep Talking on Your iPhone",
    description:
      "Record possible sleep talking with your iPhone, without an Apple Watch. Check your setup, replay clips, and understand why Go Sleep does not create transcripts.",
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
      {
        title: "Check a locked-screen session before relying on it overnight",
        body: `<p>Test your actual recording setup before an overnight session. A dark display alone does not tell you whether recording is continuing, and another app’s background-recording promise does not establish how Go Sleep behaves on your phone.</p><ol><li>While awake, check microphone permission, start a Go Sleep session, and note the clock time.</li><li>Lock the screen and leave the phone in its intended bedside position for a few minutes.</li><li>Unlock it and check whether the session is still active. End the test normally, then compare its saved start and end times with your notes.</li><li>If it ended early, repeat once with optional music and other audio apps stopped. Note the interruption time and any message shown, then use the <a href="${root}no-sleep-recordings/">recording checklist</a>.</li></ol><p>For example, a test intended to run from 9:00 to 9:05 p.m. that ends at 9:01 needs investigation before bedtime. A successful short test only checks that short session; it cannot guarantee an uninterrupted night.</p><p>Do not expect an ordinary spoken test sentence to become a saved event clip. Use <a href="https://support.apple.com/en-us/101600">Apple’s Voice Memos microphone test</a> separately if you need to check audibility. Keep the distinction between an active session, its recorded time range, and the particular clips the detector retained.</p>`,
      },
      {
        title: "Do I need an Apple Watch to record sleep talking?",
        body: `<p>No Apple Watch is needed for Go Sleep’s iPhone sound recording. Its published description explains that the iPhone microphone captures sounds and analysis runs on the phone. Recording bedroom audio is a different task from tracking sleep stages with a wearable.</p><ol><li>Check the current iPhone and iOS requirements on the <a href="${store}">App Store page</a>. A watch is not a substitute for a supported recording phone.</li><li>Allow microphone access when you intend to record, start the session before bed, and leave the iPhone beside the bed with its microphone uncovered.</li><li>After waking, end the session and review its recorded period and any detected clips. Check the <a href="${root}no-sleep-recordings/">recording checklist</a> if the session is missing or ended early.</li></ol><p>For example, you can use a bedside iPhone while wearing no watch. That does not mean each sound clip establishes when you were asleep, or which sleep stage you were in. Apple’s separate <a href="https://support.apple.com/en-us/108906">Apple Watch sleep-tracking instructions</a> describe its wearable-based workflow; do not transfer those results or setup requirements to an audio clip.</p><p>If your goal is simply to hear possible sleep talking, test the phone setup first rather than buying extra hardware for that task. If you need sleep-stage information, check the specific data source and feature you intend to use. Read the <a href="${root}read-sleep-sound-report/">sound-report guide</a> to keep recording time, sound events, and score interpretation separate.</p>`,
      },
      {
        title: "Why is there no transcript of a possible sleep-talking clip?",
        body: `<p>Go Sleep does not perform speech transcription in its current published description. “Possible Sleep Talking” is a sound category, not a written transcript, and it does not confirm the speaker’s identity or that the person was asleep.</p><ol><li>Open the particular clip and replay it at a comfortable volume. Listen to the captured audio rather than expecting a hidden text view.</li><li>If you want a personal written note, write down only the words you can actually hear. Mark uncertain sections as unclear instead of filling in a sentence that seems to fit.</li><li>Keep the event time and context alongside that note. A television, another person, or an awake conversation can be relevant to what the microphone captured.</li><li>If the clip will not play, use the <a href="${root}no-sleep-recordings/">playback and retention checklist</a>. A missing file cannot be interpreted from its category label alone.</li></ol><p>For example, if you hear one clear word followed by a muffled sound, a useful note is “one clear word; remainder unclear.” It is not evidence for a complete conversation or the meaning of a dream. Do not infer a medical condition or someone’s private intentions from an uncertain recording.</p><p>Other products may offer transcription, but that does not add it to Go Sleep. Before using a separate service, check where it processes audio and who may be audible in the clip. The <a href="${store}">Go Sleep listing</a> and <a href="/gosleep/privacy/">privacy policy</a> describe its own processing and sharing boundaries.</p>`,
      },
    ],
  },
  {
    slug: "no-sleep-recordings",
    title: "No Sleep Recordings in the Morning? Check These Things First",
    description:
      "Missing sleep clips? Check sessions, microphone permission, and retained audio, including old clips that will not play despite a visible report.",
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
      {
        title: "A report is still visible, but its old clip will not play",
        body: `<p>A saved report and a retained audio clip are different things. If a past night still appears but a clip cannot be played, check retention and storage context before treating the problem as a failed microphone.</p><ol><li>Write down the night and event time. Check whether another recent clip plays, so you can separate one unavailable file from a wider playback problem.</li><li>Review the retention option currently selected in Go Sleep. Its <a href="/gosleep/privacy/">privacy policy</a> describes session summaries and playable clips separately; do not assume that keeping a summary keeps its original audio indefinitely.</li><li>If you already enabled private iCloud Sync, check the app’s current sync state and the device you recorded on. Do not assume that enabling sync now proves an older missing clip has a cloud copy.</li><li>Keep any working copy intact and contact <a href="/gosleep/support/">support</a> if the cause is unclear. Include the event date, app version, selected retention option, and whether other clips play.</li></ol><p>For example, an old report with an unavailable clip may be consistent with a retention setting, but that observation alone does not identify the cause. Avoid reinstalling or deleting sleep data while investigating.</p><p>Changing a retention setting or purchase plan should not be treated as a promise to recover audio that has already been removed. For an important clip that is still playable, review the <a href="${root}night-sounds/#export-a-clip-without-publishing">private export checklist</a> before relying on an in-app report as your only copy.</p>`,
      },
    ],
  },
  {
    slug: "partner-snoring-recordings",
    title: "Can a Snore Recorder Tell Whether It Was You or Your Partner?",
    description:
      "A bedside recorder can hear both sleepers, fans, and white noise. Review uncertain clips without treating labels or loudness as proof of identity.",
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
      {
        title: "Check whether a fan or white-noise source is confusing the recording",
        body: `<p>A snoring label does not establish that the sound came from either sleeper. Room noise is another possible source, and a microphone recording cannot automatically prove that a particular noise was excluded.</p><ol><li>List the sounds present: a fan, air conditioner, television, speaker, or a phone playing white noise. Note their positions relative to the recording phone.</li><li>While awake, make a brief Voice Memos sample with the room arranged as usual. Listen for the continuous hum, airflow, or repeated audio pattern. This helps you recognize the room sound; it does not measure Go Sleep’s detection accuracy.</li><li>Keep the recording phone’s position and the noise source’s setting consistent across the nights you intend to compare. Avoid directing a fan’s airflow into the microphone.</li><li>Replay uncertain night clips against that room context. If you cannot identify the source, record “uncertain room sound” in your own notes rather than assigning it to a person.</li></ol><p>If white noise and recording use the same iPhone, test that combination before bedtime. Do not transfer audio-playback rules from another recorder to Go Sleep without checking your setup.</p><p>For example, the same steady mechanical hum in an awake sample and a night clip is a reason to investigate room noise. It is not proof that every other clip is genuine snoring. Consult the <a href="${root}no-sleep-recordings/">recording checklist</a> for interruptions and the <a href="${root}snoring-score-sleep-apnea/">score guide</a> before interpreting a changed result.</p>`,
      },
    ],
  },
  {
    slug: "snoring-score-sleep-apnea",
    title: "Does a High Snoring Score Mean Sleep Apnea?",
    description:
      "Compare snoring recordings with a consistent setup and understand score limits. An audio trend cannot diagnose or rule out sleep apnea.",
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
      {
        title: "Compare nights with a consistent setup and a simple log",
        body: `<p>Compare recordings made under similar conditions before interpreting a changed number. Different recording lengths, microphone positions, or room sounds can make two nights difficult to compare, even when both have a visible report.</p><ol><li>Use the same phone and bedside position, with the microphone uncovered. Note a different room or a second sleeper instead of silently treating that night as equivalent.</li><li>Check the recorded start and end times and any available data-quality context. Recording duration is not the same as a clinically measured time asleep.</li><li>Keep a separate note of the date, recorded period, room noise, phone position, and how you felt during the day. Use the values the report actually supplies; leave unavailable values blank.</li><li>When trying a non-medical setup adjustment, change one detail at a time and look across several comparable nights. Keep partial or unusually noisy sessions visibly separate in your notes.</li></ol><p>For example, a seven-hour bedside session and a two-hour session recorded near the floor should not be treated as a clean before-and-after comparison. A lower value may reflect the changed recording conditions rather than a change in your night sounds.</p><p>An observational log cannot establish that an adjustment caused an improvement, and it does not diagnose sleep apnea. The <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis">NHLBI explains the role of clinical evaluation and sleep studies</a>. Do not change prescribed treatment to run an app experiment; bring persistent symptoms and relevant notes to your healthcare professional.</p>`,
      },
    ],
  },
  {
    slug: "read-sleep-sound-report",
    updated: "2026-12-09",
    title: "How to Read a Go Sleep Sound Report",
    description:
      "Read a sleep sound report: distinguish a missing score from zero, interpret relative loudness, and check recording context before comparing nights.",
    steps: [
      {
        title: "A missing snoring score is not the same as zero",
        body: `<p>A missing score means that a value was not provided. Zero is a reported value. Do not turn a blank, dash, or unavailable score into a zero in your notes, and do not treat either state as proof that breathing was normal.</p><ol><li>Confirm which night and recording you are viewing. Compare its saved start and end times with the period you intended to record.</li><li>Read any data-quality explanation shown with the report. Go Sleep’s <a href="/gosleep/?lang=en-US">published product page</a> describes context for nights that cannot be scored; use the explanation actually provided rather than guessing a cause from the missing number.</li><li>Separate the score from clip playback. A report can contain other observations, while an individual clip may be unavailable for a different reason. Use the <a href="${root}no-sleep-recordings/">recording and retention checklist</a> for that problem.</li><li>When keeping a log, leave a missing value blank and note the displayed reason. If a value remains unexpectedly unavailable, preserve the report and contact <a href="/gosleep/support/">support</a> with the date, app version, and visible status.</li></ol><p>For example, averaging a reported 20 with an unavailable night as though it were zero produces a misleading result. There is no need to invent a replacement score: keep the recorded value and the missing night separate.</p><p>Do not borrow another app’s minimum recording time or scoring formula to explain Go Sleep. Its Snore Load is wellness information, not a diagnosis. See <a href="${root}snoring-score-sleep-apnea/">the snoring-score guide</a> and the <a href="https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis">NHLBI diagnosis guidance</a> if your concern is a health condition.</p>`,
      },
      {
        title: "Relative loudness is not a calibrated sound-pressure reading",
        body: `<p>Read a value labelled relative loudness as a comparison in the recording, not as a calibrated sound-pressure level in the room. A relative dB difference and an absolute sound level are different measurements; neither a category label nor your playback volume supplies the missing reference.</p><ol><li>Read the metric’s label and context before comparing numbers. Go Sleep’s <a href="${store}">public description</a> calls this relative loudness; it does not present the night report as a calibrated sound-level meter.</li><li>Keep the same phone, bedside position, microphone exposure, and room-noise setup for the recordings you compare. Note a moved phone or a different room instead of treating the recordings as identical conditions.</li><li>Replay a clip to understand what was captured, using a comfortable listening volume. Turning up playback does not establish how loud the original sound was in the bedroom.</li><li>If you need an absolute acoustic measurement, use a method with the required reference and calibration rather than converting a relative app value into a room-level number. The <a href="https://www.cdc.gov/niosh/noise/about/app.html">NIOSH sound-measurement guidance</a> explains accuracy and measurement requirements for that separate task.</li></ol><p>For example, a relative value of +10 dB is not a statement that the bedroom sound level was 10 dB SPL. Do not assign it a hearing-risk threshold or compare it directly with a calibrated meter’s reading.</p><p>If the metric is unavailable or its reference is unclear, leave it out of a numerical comparison. The <a href="${root}snoring-score-sleep-apnea/">consistent-setup log</a> can still record dates, session context, and observations without inventing a measurement.</p>`,
      },
    ],
  },
];
