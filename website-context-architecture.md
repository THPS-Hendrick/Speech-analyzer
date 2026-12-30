# THPS Website Architecture Blueprint
*Auto-generated snapshot of site schemas and hierarchy.*

---

## File: /website/about.html

**Title:** About Tom Hendrick | Data-Driven Public Speaking Coach

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": "https://www.tomhendrick.com/about#profilepage",
          "url": "https://www.tomhendrick.com/about",
          "name": "About Tom Hendrick",
          "image": "https://www.tomhendrick.com/image/uq/tom-hendrick-public-speaking-research-uq.webp",
          "mainEntity": {
            "@id": "https://www.tomhendrick.com/#person"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why is data-backed coaching better than subjective feedback?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Subjective coaching relies on opinions, whereas data-backed coaching measures actual speaking metrics like WPM, Pause %, and Runtime. Tracking these objective speech benchmarks lets speakers identify mechanical bottlenecks and measure real progress under pressure."
              }
            },
            {
              "@type": "Question",
              "name": "How does the Repeat and Count framework reduce cognitive load?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The Repeat and Count framework down-regulates the SAM Axis by giving the brain a familiar structure under pressure. By declaring a structure upfront, speakers reduce extraneous cognitive load and free up working memory to deliver clear, confident answers."
              }
            },
            {
              "@type": "Question",
              "name": "What causes Skill Inhibition during public speaking?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Skill Inhibition is caused by perceived social threats triggering the amygdala and SAM system, which temporarily disrupts executive functioning. Data-driven public speaking coaching trains professionals to bypass this biological response through constrained, measurable practice."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: Meet Tom Hendrick: Data-Driven Public Speaking Coach
- H2: Verified Recognition &amp; Research
- H2: Presented at The University of Queensland (ALAA 2026)
- H2: Why Data-Driven Coaching Works for High-Stakes Presentations
- H3: Technical Engineering &amp; Satellite Presentations
- H3: Venture Capital &amp; Startup Pitches
- H3: C-Suite &amp; Boardroom Transformation
- H2: Why Executives Train with the Vocal Mechanics Method
- H3: Why is data-backed coaching better than subjective feedback?
- H3: How does the Repeat and Count framework reduce cognitive load?
- H3: What causes Skill Inhibition during public speaking?
- H2: Ready to Benchmark Your Delivery?

---

## File: /website/articles/case-studies.html

**Title:** Case Study: Narmada's HIH Conference Presentation | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.tomhendrick.com/articles/case-studies#article",
  "headline": "How a Food Safety Auditor Mastered the HIH Conference Under Pressure",
  "description": "A data-driven case study detailing how an executive optimized her speaking tempo from 166 WPM to 123 WPM using speech biometrics and the Vocal Mechanics Method.",
  "author": {
    "@id": "https://www.tomhendrick.com/#person"
  },
  "publisher": {
    "@id": "https://www.tomhendrick.com/#org"
  },
  "mentions": {
    "@id": "https://www.tomhendrick.com/services/mic-check-app#software"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.tomhendrick.com/articles/case-studies"
  }
}
```

**Headings:**
- H1: How a Food Safety Auditor Mastered the HIH Conference Under Pressure
- H2: Executive Summary / TL;DR
- H3: Interactive Tool: Test Your Speech Mechanics
- H3: Try Narmada's Simulated Exercise
- H2: The Baseline Challenge: High Runtime and Intangible Data
- H2: The Intervention: Simulating Pressure
- H2: The Final Result: Authority Through Pacing
- H3: Visualizing the Cognitive Transformation
- H3: Narmada Oogathoo
- H3: How the Mic-Check Scorer Engine Measures Your Spoken Voice
- H3: Stop Guessing. Start Measuring.

---

## File: /website/articles/glossary.html

**Title:** Public Speaking Glossary & Metrics Directory | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": "https://www.tomhendrick.com/articles/glossary#termset",
      "name": "THPS Public Speaking & Speech Biometrics Glossary",
      "description": "Official THPS terminology dictionary for speech biometrics, the 10 core Mic-Check App metrics, 3 Voice Timeline variety metrics, diagnostic tests, and coaching frameworks.",
      "publisher": {
        "@id": "https://www.tomhendrick.com/#org"
      },
      "hasDefinedTerm": [
        {
          "@type": "DefinedTerm",
          "name": "THPS Speech Assessment",
          "description": "A free, 1-hour, 5-step data-driven diagnostic session used to measure presentation anxiety, unscripted fluency, and vocal inhibition."
        },
        {
          "@type": "DefinedTerm",
          "name": "THPS Performance Plan",
          "description": "A premium 4-week, 1-on-1 intensive coaching program ($990 AUD) designed to move executives from cognitive strain to effortless delivery."
        },
        {
          "@type": "DefinedTerm",
          "name": "Mic-Check App",
          "description": "A web browser-based educational application able to process live and recorded audio data into natural language displayed on a dashboard of 10 core speaking metrics and 3 timeline variety metrics."
        },
        {
          "@type": "DefinedTerm",
          "name": "Score Summary & Grade",
          "description": "A measure of likely ease of audience understanding across 10 core metrics. Each metric can earn up to 10 points via multi-tiered linear interpolation for a total Grade out of 100."
        },
        {
          "@type": "DefinedTerm",
          "name": "Personal %",
          "description": "Aim for 30% to 60%. Measures how much of your content describes singular specific individuals' thoughts and actions (I, he, she, etc.)."
        },
        {
          "@type": "DefinedTerm",
          "name": "Visual %",
          "description": "Aim for 20% to 50%. Measures how much of your content uses words people can visualize (colours, sizes, objects, locations, etc.)."
        },
        {
          "@type": "DefinedTerm",
          "name": "Intangible %",
          "description": "Aim for 10% to 30%. Words that are neither Personal nor Visual—usually abstract concepts, grammar, and filler. Best used selectively for powerful takeaways."
        },
        {
          "@type": "DefinedTerm",
          "name": "Words / Min (WPM)",
          "description": "Aim for 100 to 155 WPM. Measures how many words you say per minute on average, capturing both how fast you speak and how much you pause."
        },
        {
          "@type": "DefinedTerm",
          "name": "Syllables / Sec (SPS)",
          "description": "Aim for 3.5 to 4.5 SPS. Our Mumble Meter—measures how many syllables you pronounce per active second of speech excluding pauses."
        },
        {
          "@type": "DefinedTerm",
          "name": "Pause %",
          "description": "Aim for 15% to 35%. Measures the share of total time spent pausing to allow audiences to digest your content."
        },
        {
          "@type": "DefinedTerm",
          "name": "Runtime",
          "description": "Aim for 3.0s to 7.0s. On average, how long you speak continuously until you take a Noticeable Pause that audiences can register."
        },
        {
          "@type": "DefinedTerm",
          "name": "Noticeable Pause",
          "description": "A structural pause with a duration longer than 700 milliseconds (0.70s), used to segment ideas and give listeners processing space."
        },
        {
          "@type": "DefinedTerm",
          "name": "Read-Level (formerly Comp-Grade)",
          "description": "Aim for 6.0 to 11.0 (Plain English). Scores your word and sentence complexity against academic reading comprehension indexes such as Flesch-Kincaid, Fog, SMOG, and Coleman-Liau."
        },
        {
          "@type": "DefinedTerm",
          "name": "Simple %",
          "description": "Aim for 80% to 90%. Measures the percentage of your words matching the 10,000 most familiar English words for native and non-native speakers."
        },
        {
          "@type": "DefinedTerm",
          "name": "Clarity %",
          "description": "Aim for above 90%. Measures how confident Google Speech-to-Text was at accurately transcribing each word you pronounced."
        },
        {
          "@type": "DefinedTerm",
          "name": "Pause Variation (Pause Var.)",
          "description": "A Voice Timeline variety metric scored via the Non-Dominance Formula (avoid Low <50%; aim for High >60%). Tracks how many different pause durations you use from Short (0.35s–0.70s) to Extreme (>2.20s)."
        },
        {
          "@type": "DefinedTerm",
          "name": "Volume Variation (Voice Var.)",
          "description": "A Voice Timeline variety metric scored via the Non-Dominance Formula (avoid Low <50%; aim for High >60%). Tracks how many words reach distinct relative 8dB volume tiers from Very Quiet (<-11dB) to Very Loud (>+11dB)."
        },
        {
          "@type": "DefinedTerm",
          "name": "Pace Variation (Pace Var.)",
          "description": "A Voice Timeline variety metric scored via the Non-Dominance Formula (avoid Low <50%; aim for High >60%). Tracks how many continuous speech runtimes hit distinct Syllables/sec tiers from Very Slow (<3.1 SPS) to Very Fast (>4.9 SPS)."
        },
        {
          "@type": "DefinedTerm",
          "name": "Skill Inhibition",
          "description": "The foundational premise of THPS coaching—how much perceived pressure causes a speaker's existing speaking skills to decline, akin to a professional athlete faltering under pressure."
        }
      ]
    }
```

**Headings:**
- H1: THPS Glossary: Speech Biometrics &amp; Delivery Metrics
- H2: Core Brand Entities &amp; Coaching Programs
- H3: THPS
- H3: THPS Speech Assessment
- H3: THPS Performance Plan
- H3: Mic-Check App
- H3: Mic-Check Pro
- H3: Fun Fridays
- H2: Mic-Check App Core Metrics (Score Summary)
- H3: Score Summary &amp; Grade
- H3: Personal %
- H3: Visual %
- H3: Intangible %
- H3: Words / Min (WPM)
- H3: Syllables / Sec (SPS)
- H3: Pause %
- H3: Runtime (s)
- H3: Noticeable Pause
- H3: Read-Level (formerly Comp-Grade)
- H3: Simple %
- H3: Clarity %
- H2: Voice Timeline Variety Metrics
- H3: Pause Var. (Pause Variation)
- H3: Voice Var. (Volume Variation)
- H3: Pace Var. (Pace Variation)
- H2: Diagnostic Frameworks &amp; Tests
- H3: Skill Inhibition
- H3: SAMS Test (Sympathetic Adreno-medullary System)
- H3: VVIQ (Vividness of Visual Imagery Questionnaire)
- H3: Vocal Inhibition Test
- H3: Image-Based Speaking Test
- H3: Rules-Based Speaking Test
- H2: Ready to Benchmark Your Speech Metrics?

---

## File: /website/articles/improve-speaking-voice-inhibition.html

**Title:** The Vocal Inhibition Test: Moving Your Voice Under Pressure | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://www.tomhendrick.com/articles/improve-speaking-voice-inhibition#article",
          "headline": "The Vocal Inhibition Test: The Neuroscience of Sound Change",
          "description": "Learn why the human ear prioritizes changes in sound, and how to eliminate the internal friction preventing you from speaking dynamically under pressure.",
          "author": {
            "@id": "https://www.tomhendrick.com/#person"
          },
          "publisher": {
            "@id": "https://www.tomhendrick.com/#org"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.tomhendrick.com/articles/improve-speaking-voice-inhibition"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is Vocal Inhibition in public speaking?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Vocal inhibition is the psychological and physical friction a speaker feels when attempting to move their voice to the extremes (very slow, very loud) under pressure. An inhibited speaker retreats to a monotone delivery."
              }
            },
            {
              "@type": "Question",
              "name": "Why are monotone speakers hard to listen to?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The human ear does not passively record continuous sound; it acts as an anatomical alert system that only prioritizes changes in sound. A monotone speaker provides no variance, causing the listener's brain to tune them out, similar to the constant hum of a refrigerator."
              }
            },
            {
              "@type": "Question",
              "name": "What is the 5-Step Sound Change System?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The 5-Step Sound Change System is a framework classifying vocal intensity from Level 1 to Level 5. Level 1 is painfully slow and serious, while Level 5 is extremely loud and fast. A confident, anytime speaker must have a surplus of ability to hit these extremes on command."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: The Vocal Inhibition Test
- H2: Are you vocally inhibited?
- H3: 
- H3: 
- H3: Calculating your metrics...
- H2: Your Diagnostic Results
- H2: Why Vocal Inhibition Destroys Public Speaking
- H3: The "Anytime Speaker" vs. The Living Room Speaker
- H2: The 5-Step Sound Change System
- H3: Level 1 (Painfully Slow & Serious)
- H3: Level 2 (Measured)
- H3: Level 3 (Baseline)
- H3: Level 4 (Elevated)
- H3: Level 5 (Animated & Elated)
- H2: Signal vs. Noise: Why Delivery Matters
- H3: The Refrigerator Analogy: How the Ear Works
- H2: Frequently Asked Questions

---

## File: /website/articles/presentation-nerves-sams-test.html

**Title:** Why Do I Get Nervous When I Present? The SAMS Test | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://www.tomhendrick.com/articles/presentation-nerves-sams-test#article",
          "headline": "Why Do I Get Nervous When I Present? Understanding the SAMS Test",
          "description": "Learn the biological reasons behind public speaking nerves and how the Sympathetic Adreno-medullary System (SAM Axis) triggers Skill Inhibition.",
          "author": {
            "@id": "https://www.tomhendrick.com/#person"
          },
          "publisher": {
            "@id": "https://www.tomhendrick.com/#org"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.tomhendrick.com/articles/presentation-nerves-sams-test"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why do I get nervous when I present?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Public speaking nerves are triggered by the Sympathetic Adreno-medullary System (SAM Axis). Because the primitive brain does not conceptually understand 'public speaking,' it interprets the physical environment of standing alone facing a group as a survival threat, triggering an involuntary fight-or-flight response."
              }
            },
            {
              "@type": "Question",
              "name": "What is the SAMS Test for public speaking?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The SAMS Test is a diagnostic framework by Tom Hendrick Public Speaking that maps a speaker's nervous system response across four distinct types of pressure: Preparation, Presentation, Giving Conflict, and Receiving Conflict."
              }
            },
            {
              "@type": "Question",
              "name": "Why do I go blank during a presentation?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Going blank, known as hitting the 'Red Zone,' is a Neurological Resource Trade-Off. When the amygdala detects a severe threat, it pulls energy away from the prefrontal cortex (responsible for language and reasoning) to feed primitive survival centers, physically preventing you from generating words."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: The SAMS Test: Identify Your Speaking Nerves
- H2: Speaking Nerves Survey
- H3: 
- H3: Calculating your profile...
- H2: Your Speaking Pressure Profile
- H2: 
- H2: Speaking Nerves Quiz
- H3: 
- H2: Quiz Results
- H2: Why Do I Get Nervous When I Present?
- H3: The SAM Axis (Sympathetic Adreno-medullary System)
- H3: Voluntary vs. Involuntary Control
- H3: The "Red Zone" and The Neurological Resource Trade-Off
- H3: How to Stop Getting Flustered
- H2: Frequently Asked Questions

---

## File: /website/articles/speak-without-script-image-test.html

**Title:** How to Speak Without a Script: The Image-Based Test | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://www.tomhendrick.com/articles/speak-without-script-image-test#article",
          "headline": "How to Speak Without a Script: The Image-Based Test",
          "description": "Learn the cognitive mechanics of generating a 'mental movie' to speak effortlessly without a script, tailored to your VVIQ profile.",
          "author": {
            "@id": "https://www.tomhendrick.com/#person"
          },
          "publisher": {
            "@id": "https://www.tomhendrick.com/#org"
          },
          "mentions": {
            "@id": "https://www.tomhendrick.com/services/mic-check-app#software"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.tomhendrick.com/articles/speak-without-script-image-test"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is it better to memorize a script or speak without one?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Reading a word-perfect script can make you sound clunky and unnatural, and it is highly impractical for 'anytime' speaking like interviews or Q&A sessions. It is better to use structured frameworks or mental imagery to speak extemporaneously."
              }
            },
            {
              "@type": "Question",
              "name": "How do I use mental images to speak without a script?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Instead of recalling memorized text, you play a 'mental movie' or visualize a specific image in your head. Your brain then naturally word-associates to describe what you are seeing, lowering cognitive load and increasing sensory descriptions."
              }
            },
            {
              "@type": "Question",
              "name": "Why is storytelling hard for some speakers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Storytelling requires generating vivid imagery. For speakers with Hypophantasia or Aphantasia, generating mental images requires immense cognitive effort. They must rely on automated structural rules to free up enough working memory to tell a story."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: Image-Based Speaking Test
- H2: No Script Image Test
- H3: 
- H3: Transcribing & Analyzing...
- H2: Test Complete
- H2: The Pitfalls of the Word-Perfect Script
- H2: How to Read an "Image Script"
- H2: Navigating Your Cognitive Imagery Profile
- H3: For Hypophantasia Speakers (High Effort)
- H3: For Hyperphantasia Speakers (The Visual Superpower)
- H2: Frequently Asked Questions

---

## File: /website/articles/speak-without-script-rules-test.html

**Title:** Cognitive Load in Public Speaking: The Rules-Based Test | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://www.tomhendrick.com/articles/speak-without-script-rules-test#article",
          "headline": "Cognitive Load in Public Speaking: The Rules-Based Test",
          "image": "https://www.tomhendrick.com/image/uq/tom-hendrick-cognitive-load-simulator-alaa-2026.webp",
          "description": "Discover why bolting on untrained speaking 'tips' overloads your working memory, and how to reach the autonomous phase of skill acquisition.",
          "author": {
            "@id": "https://www.tomhendrick.com/#person"
          },
          "publisher": {
            "@id": "https://www.tomhendrick.com/#org"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.tomhendrick.com/articles/speak-without-script-rules-test"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why do I forget everything when I stand up to speak?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Forgetting what to say is caused by cognitive overload. When you try to manually manage too many untrained skills at once (like pacing, body language, and word choice), your working memory maxes out and crashes under pressure."
              }
            },
            {
              "@type": "Question",
              "name": "How do I stop overthinking my presentations?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You must drill a small number of core speaking frameworks (like Repeat & Count) until they reach the Autonomous Phase of skill acquisition, meaning your cerebellum executes them automatically with zero conscious thought."
              }
            },
            {
              "@type": "Question",
              "name": "Should I copy the speaking style of famous speakers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. Constantly reinventing yourself to mimic others traps you in the high-effort Cognitive Phase of learning. You must groove your own unique, consistent style so that your intrinsic feedback can self-correct you effortlessly."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: Rules-Based Speaking Test
- H2: Cognitive Load Sprint
- H3: 
- H2: Level 1 Complete
- H2: Test Complete
- H2: The Juggler Analogy: Why Speaking "Tips" Cause You to Fail
- H2: The Science of Effortless Speaking
- H3: The Stages of Skill Acquisition
- H3: The Cerebellum and Intrinsic Feedback
- H3: The Reinvention Pitfall
- H2: Frequently Asked Questions

---

## File: /website/articles/speak-without-script-vviq-test.html

**Title:** How to Speak Without a Script: The VVIQ Test | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://www.tomhendrick.com/articles/speak-without-script-vviq-test#article",
          "headline": "How to Speak Without a Script: The VVIQ Test",
          "description": "Discover how your brain's natural imagery ability (from Aphantasia to Hyperphantasia) dictates how you should prepare and deliver unscripted presentations.",
          "author": {
            "@id": "https://www.tomhendrick.com/#person"
          },
          "publisher": {
            "@id": "https://www.tomhendrick.com/#org"
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://www.tomhendrick.com/articles/speak-without-script-vviq-test"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the Vividness of Visual Imagery Questionnaire (VVIQ)?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The VVIQ is a psychological assessment tool used to measure a speaker's capacity for visual thinking, placing them on a spectrum from Aphantasia (no mental imagery) to Hyperphantasia (extremely vivid mental imagery)."
              }
            },
            {
              "@type": "Question",
              "name": "How does Aphantasia affect public speaking?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "An inability to see images in your mind. Aphantasia speakers tend to improve rules-based (non-image-based) skills faster than the other speaker types. When no structure or process comes to mind they are at risk of going blank, because they have no way to generate images in their mind."
              }
            },
            {
              "@type": "Question",
              "name": "What is the best way to memorize a speech without a script?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You should not memorize a script. Instead, you should prompt yourself using methods that match your VVIQ profile. Hyperphantasic speakers should use visual cues, while Aphantasic speakers should rely on structural frameworks like the Repeat and Count method."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: The VVIQ Test: How to Speak Without a Script
- H2: Vividness of Visual Imagery Questionnaire
- H3: 
- H3: Calculating your profile...
- H2: Your Imagery Profile:
- H2: Visualizing Words: Why You Go Blank Under Pressure
- H2: What is Your Cognitive Imagery Profile?
- H3: The Aphantasia Speaker
- H3: The Hypophantasia Speaker
- H3: The Phantasia Speaker
- H3: The Hyperphantasia Speaker
- H2: Frequently Asked Questions

---

## File: /website/articles/transformations-hub.html

**Title:** Data-Driven Public Speaking Transformations | Tom Hendrick

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.tomhendrick.com/articles/transformations-hub#collectionpage",
          "url": "https://www.tomhendrick.com/articles/transformations-hub",
          "name": "Data-Driven Public Speaking Transformations",
          "about": {
            "@id": "https://www.tomhendrick.com/#org"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How does Tom Hendrick measure public speaking improvements?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Tom Hendrick uses the Mic-Check App to measure every client's baseline across 10 core metrics—including WPM, SPS, Pause %, Runtime, Read-Level, Simple %, Personal, Visual, Intangible, and Clarity %—for a Grade out of 100. Repeating these measurements weekly provides objective progress-tracking instead of subjective coaching opinions."
              }
            },
            {
              "@type": "Question",
              "name": "How fast can clients see results from data-driven speech coaching?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Many clients calibrate delivery metrics like WPM and Pause % within a single 30-to-60-minute Mic-Check App session or THPS Speech Assessment. For lasting composure under pressure, the 4-week THPS Performance Plan builds automatic Repeat and Count habits across four 1-hour coaching sessions in Adelaide or online."
              }
            },
            {
              "@type": "Question",
              "name": "Are these client transformations verified externally?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Every client outcome featured on Tom Hendrick Public Speaking is backed by verified 5.0-star Google Reviews, public LinkedIn Recommendations, and measured Mic-Check App scorecards. Readers can click directly through each transformation card to view the client's original Google review or full before-and-after case study."
              }
            }
          ]
        }
      ]
    }
```

**Headings:**
- H1: Data-Driven Public Speaking Transformations
- H2: Mastering the HIH Conference Under Pressure
- H2: From 197 WPM Overload to 100/100 Control
- H3: eChallenge 2026 People's Choice &amp; 3rd Place Pitch
- H3: Winning the $4,000 eChallenge Pitch Prize
- H3: Optimized Executive Pace to 145&ndash;150 WPM
- H3: Mastering Professional Pitching &amp; Q&amp;A
- H2: Frequently Asked Questions
- H2: Ready to Benchmark Your Own Speaking Transformation?

---

## File: /website/contact.html

**Title:** Contact Tom Hendrick | Book Your Speech Assessment

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.tomhendrick.com/contact#contactpage",
  "url": "https://www.tomhendrick.com/contact",
  "name": "Contact Tom Hendrick Public Speaking",
  "mainEntity": {
    "@id": "https://www.tomhendrick.com/#org"
  }
}
```

**Headings:**
- H1: Start Your Data-Driven Communication Training
- H2: Book Your THPS Speech Assessment
- H2: Corporate Inquiries & Online Classes
- H3: Global Coaching from Adelaide
- H3: Message Sent!

---

## File: /website/index.html

**Title:** Data-Driven Public Speaking Coach Adelaide | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a good words-per-minute pace for a business presentation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "According to Mic-Check App data, the ideal pace for a corporate presentation is between 100 and 155 WPM. Anything faster than 155 WPM triggers cognitive strain for both the speaker and the audience, while dropping below 100 WPM risks listener disengagement during long business updates."
          }
        },
        {
          "@type": "Question",
          "name": "How does the Mic-Check Pro membership work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Mic-Check Pro membership operates on a compounding model. For $9.90 per month (or $99 per year), you get full access to the live analyzer, advanced voice graphing, cloud history tracking, and all structured daily training modules."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between subjective coaching and a THPS Speech Assessment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Subjective coaching relies on a trainer's personal opinion of your delivery. A THPS Speech Assessment uses software to map your vocal biometrics, providing hard data on your pace, filler words, and vocal variety so we know exactly what mechanical flaws to fix."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to be in Adelaide for coaching?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. While we have a physical Training Centre in Adelaide (Suite 110, 147 Pirie Street), the THPS Performance Plan and all diagnostic assessments can be conducted globally via Zoom, utilizing live screen-sharing of the Mic-Check App."
          }
        }
      ]
    },
    {
      "@type": "VideoObject",
      "name": "Live Executive Coaching: Overcoming Skill Inhibition",
      "description": "Public speaking coach Tom Hendrick uses live audio data from the Mic-Check App to help a corporate executive reduce their pacing to the optimal WPM zone.",
      "thumbnailUrl": "https://www.tomhendrick.com/image/thps-executive-coaching-online-mic-check-app-progress.webp",
      "uploadDate": "2026-10-19T08:00:00+10:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/VHKt58SrD1Q",
      "publisher": {
        "@id": "https://www.tomhendrick.com/#org"
      }
    }
  ]
}
```

**Headings:**
- H1: Data-Driven Public Speaking Coach in Adelaide &amp; Online
- H2: Online Coaching, Classes, and Software to Master Your Voice
- H3: Measured Practice
- H3: Professional Coaching
- H3: Group Practice
- H2: Why the Best Executives Train with Objective Speech Metrics
- H2: The Mic-Check App: A Launch Monitor for Public Speaking
- H3: Monitor Pace, Pauses, and Vocal Variety in Real-Time
- H3: Practice with Guided Daily Training Courses
- H2: Proven Results for Corporate Professionals
- H3: See How Data Transforms Delivery
- H3: Verified Reviews
- H3: Frequently Asked Questions About Business Presentation Training

---

## File: /website/members/account.html

**Title:** Account Management | THPS Member Portal

**Headings:**
- H1: Account Management
- H2: Sign in to manage your account
- H2: Profile Details
- H2: Billing &amp; Plan
- H3: Loading subscription...
- H3: Upgrade to Mic-Check Pro
- H3: Invoices &amp; Tax Receipts
- H2: Coaching Integration (CRM)
- H2: Legal &amp; Session

---

## File: /website/members/login.html

**Title:** Log In or Sign Up | Mic-Check App by Tom Hendrick

**Headings:**
- H3: Authenticating...
- H1: Log in or create an account
- H2: Unlock Mic-Check Pro for $9.90/mo

---

## File: /website/members/mic-check.html

**Title:** Mic-Check App Native Hub | THPS

**Headings:**
- H2: Authenticating...
- H1: Mic-Check Dashboard

---

## File: /website/members/progress.html

**Title:** My Coaching Progress | THPS Member Portal

**Headings:**
- H2: Syncing your progress...
- H1: Welcome back, Member.
- H3: The SAMS Test
- H3: The VVIQ Test
- H3: The Vocal Inhibition Test
- H3: Image-Based Speaking Test
- H3: Rules-Based Speaking Test
- H3: Understanding Your Assessment

---

## File: /website/partials/entity-graph.html

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.tomhendrick.com/#website",
      "url": "https://www.tomhendrick.com",
      "name": "Tom Hendrick Public Speaking",
      "publisher": {
        "@id": "https://www.tomhendrick.com/#org"
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.tomhendrick.com/#org",
      "name": "Tom Hendrick Public Speaking",
      "alternateName": "THPS",
      "legalName": "Thomas Geoffrey Hendrick",
      "url": "https://www.tomhendrick.com",
      "email": "tom@tomhendrick.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.tomhendrick.com/image/thps-logo-tom-hendrick-public-speaking.svg"
      },
      "image": "https://www.tomhendrick.com/image/thps-logo-tom-hendrick-public-speaking.svg",
      "telephone": "+61419499331",
      "vatID": "56949157639",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Suite 110, 147 Pirie Street",
        "addressLocality": "Adelaide",
        "addressRegion": "SA",
        "postalCode": "5000",
        "addressCountry": "AU"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -34.9252,
        "longitude": 138.6063
      },
      "hasMap": "https://share.google/kHZUi7WQn41lychE5",
      "sameAs": [
        "https://www.linkedin.com/in/tomghendrick/",
        "https://www.youtube.com/@tomhendrick_com",
        "https://www.facebook.com/profile.php?id=61578697681461",
        "https://www.instagram.com/tomhendrick_com/",
        "https://www.eventbrite.com.au/o/tom-hendrick-114261070621",
        "https://share.google/kHZUi7WQn41lychE5"
      ],
      "founder": {
        "@id": "https://www.tomhendrick.com/#person"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "90",
        "bestRating": "5"
      }
    },
    {
      "@type": "Person",
      "@id": "https://www.tomhendrick.com/#person",
      "name": "Tom Hendrick",
      "alternateName": [
        "Thomas Hendrick",
        "Thomas Geoffrey Hendrick"
      ],
      "jobTitle": "Public Speaking Coach & Speech Biomechanics Specialist",
      "description": "Adelaide-based online public speaking coach specializing in speech biometrics, reducing cognitive load, and reversing Skill Inhibition for professionals and executives.",
      "url": "https://www.tomhendrick.com/about",
      "worksFor": {
        "@id": "https://www.tomhendrick.com/#org"
      },
      "award": "10 Best Speech Coaches in Australia and New Zealand (Yoodli)",
      "sameAs": [
        "https://www.linkedin.com/in/tomghendrick/",
        "https://www.youtube.com/@tomhendrick_com",
        "https://orcid.org/0009-0002-7085-6464"
      ],
      "knowsAbout": [
        "Public Speaking Coaching",
        "Cognitive Load Theory",
        "Sympathetic Adreno-Medullary System",
        "Repeat and Count Framework",
        "Skill Inhibition",
        "Applied Linguistics",
        "Speech Biomechanics"
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.tomhendrick.com/services/mic-check-app#software",
      "name": "Mic-Check App",
      "alternateName": "Mic-Check Speech Analyzer",
      "url": "https://www.tomhendrick.com/services/mic-check-app",
      "operatingSystem": "Web Browser",
      "applicationCategory": "EducationalApplication",
      "description": "A web browser-based speech analyser that processes live and recorded audio data into natural language and scores 10 core metrics across Content, Delivery, Simplicity, and Clarity plus 3 Voice Timeline variety metrics.",
      "author": {
        "@id": "https://www.tomhendrick.com/#person"
      },
      "publisher": {
        "@id": "https://www.tomhendrick.com/#org"
      },
      "offers": [
        {
          "@type": "Offer",
          "name": "Mic-Check App Free Browser Demo",
          "price": "0",
          "priceCurrency": "AUD",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Mic-Check Pro Monthly",
          "price": "9.90",
          "priceCurrency": "AUD",
          "availability": "https://schema.org/InStock",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "9.90",
            "priceCurrency": "AUD",
            "unitCode": "MON"
          }
        },
        {
          "@type": "Offer",
          "name": "Mic-Check Pro Annual",
          "price": "99.00",
          "priceCurrency": "AUD",
          "availability": "https://schema.org/InStock",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "99.00",
            "priceCurrency": "AUD",
            "unitCode": "ANN"
          }
        }
      ]
    }
  ]
}
```

**Headings:**
- None found

---

## File: /website/partials/footer.html

**Headings:**
- None found

---

## File: /website/partials/header.html

**Headings:**
- None found

---

## File: /website/privacy.html

**Title:** Privacy Policy | Tom Hendrick Public Speaking

**Headings:**
- H1: Privacy Policy
- H2: Quick Answers
- H3: How does Tom Hendrick Public Speaking handle my personal data?
- H3: Does the Mic-Check App record or store my voice?
- H3: Are my THPS Speech Assessment and coaching sessions confidential?
- H2: Formal Privacy Policy
- H3: 1. Information We Collect
- H3: 2. How We Process Vocal Data
- H3: 3. Confidentiality and Third-Party Service Providers
- H3: 4. Cookies and Analytics
- H3: 5. Your Privacy Rights
- H3: 6. Contact Us

---

## File: /website/services/mic-check-app.html

**Title:** Mic-Check App | Measure Speech Metrics and Progress-Tracking

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Score Summary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Score Summary measures likely ease of audience understanding across 10 core metrics spanning Content, Delivery, Simplicity, and Clarity %. Each metric earns up to 10 points via multi-tiered linear interpolation for a total Grade out of 100, giving speakers an objective benchmark for every practice attempt."
      }
    },
    {
      "@type": "Question",
      "name": "What is Clarity % in the Mic-Check App?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Clarity % measures how confident Google Speech-to-Text was at transcribing each word you pronounced on average. Aim for above 90% to reach the Green Zone, giving both native English speakers and ESL professionals an objective, repeatable benchmark for clear articulation."
      }
    },
    {
      "@type": "Question",
      "name": "How is the final Grade calculated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your final Grade is a score out of 100, calculated as the sum of all 10 core metrics (up to 10 points each). Hitting a metric's Green Zone awards 10 points, falling into a Yellow Zone scales from 4.0 to 10.0 points, and Red drops toward 0.0."
      }
    }
  ]
}
```

**Headings:**
- H1: Measure your speech metrics and track progress with the Mic-Check App
- H3: Start the Mic-Check App
- H2: Presented at The University of Queensland
- H2: How the Mic-Check App Scores Your Speech
- H2: Content (What You Say)
- H3: What is the Personal metric in public speaking?
- H3: What is the Visual metric in public speaking?
- H3: What is the Intangible metric in public speaking?
- H2: Delivery (How You Sound)
- H3: What is a good speaking pace (WPM)?
- H3: What is the Syllables Per Second (SPS) metric?
- H3: What is the ideal Pause % for a presentation?
- H3: How do variance metrics affect delivery?
- H2: Simplicity (How Easily You Are Understood)
- H3: What does Runtime mean in public speaking?
- H3: What is a good Read-Level for speeches?
- H3: What is the Simple % metric?
- H2: Clarity (Articulation Confidence)
- H3: What is the Clarity % metric?
- H2: Frequently Asked Questions
- H3: Track Your History & Save Your Progress

---

## File: /website/services/online-classes.html

**Title:** Free Online Public Speaking Classes | THPS Fun Fridays

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  "@id": "https://www.tomhendrick.com/services/online-classes#event",
  "name": "THPS Fun Fridays: Online Public Speaking Class",
  "description": "A free, weekly interactive group practice session combining improv mechanics with speech metric measurement and progress-tracking using the Mic-Check App.",
  "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
  "eventSchedule": {
    "@type": "Schedule",
    "byDay": "https://schema.org/Friday",
    "scheduleTimezone": "Australia/Adelaide"
  },
  "location": {
    "@type": "VirtualLocation",
    "url": "https://www.tomhendrick.com/services/online-classes"
  },
  "organizer": {
    "@id": "https://www.tomhendrick.com/#person"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "AUD",
    "availability": "https://schema.org/InStock"
  }
}
```

**Headings:**
- H1: Your Weekly Public Speaking Workout
- H2: Fun Fridays
- H3: Live Class RSVP
- H3: Select Upcoming Classes
- H3: Confirm Your Spots
- H3: You're on the lists!
- H2: The Class Menu: What We Do Every Friday
- H3: Thinking on Your Feet
- H3: Measured Accountability
- H3: De-Inhibiting the Voice
- H3: Visualizing Transformation
- H3: Ready to Join the Community?

---

## File: /website/services/services.html

**Title:** Public Speaking Services & Coaching | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I enroll in the THPS Performance Plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Because the Performance Plan is highly tailored to your specific biomechanical and cognitive gaps, it cannot be purchased directly. All clients must first complete the Free 1-Hour THPS Speech Assessment to establish their baseline data."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a paid subscription to try the Mic-Check App?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, you can test a free browser demo of the Mic-Check App immediately. The full version, which includes historical progress tracking, courses, and daily games, is $9.90 AUD per month or $99 AUD per year."
      }
    },
    {
      "@type": "Question",
      "name": "When are the free online practice classes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We host a free online class every Friday at lunchtime. Fun Fridays is a low-pressure environment designed to help you practice your public speaking skills on camera."
      }
    }
  ]
}
```

**Headings:**
- H1: Data-driven communication coaching tailored to you
- H2: Group Practice
- H2: Professional Coaching
- H2: Measured Practice
- H3: THPS Speech Assessment
- H3: Mic-Check App
- H3: THPS Performance Plan
- H3: Online Practice Classes
- H2: Frequently Asked Questions

---

## File: /website/services/thps-performance-plan.html

**Title:** The THPS Performance Plan | Premium Online Speech Coaching

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.tomhendrick.com/services/thps-performance-plan#service",
      "name": "THPS Performance Plan",
      "description": "A premium 4-week, 1-on-1 intensive public speaking coaching program designed to move executives from cognitive strain to autonomous, effortless delivery under pressure.",
      "provider": {
        "@id": "https://www.tomhendrick.com/#org"
      },
      "offers": {
        "@type": "Offer",
        "price": "990.00",
        "priceCurrency": "AUD",
        "availability": "https://schema.org/InStock"
      }
    },
    {
      "@type": "VideoObject",
      "name": "Live Executive Coaching: THPS Performance Plan Session",
      "description": "Tom Hendrick uses real-time speech metrics from the Mic-Check App during a live 1-on-1 coaching session to help a professional stabilize pace and overcome Skill Inhibition.",
      "thumbnailUrl": "https://www.tomhendrick.com/image/thps-executive-coaching-online-mic-check-app-progress.webp",
      "uploadDate": "2026-10-19T08:00:00+10:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/VHKt58SrD1Q",
      "publisher": {
        "@id": "https://www.tomhendrick.com/#org"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does the 4-week THPS Performance Plan work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The THPS Performance Plan consists of four 1-hour private coaching sessions delivered weekly over Zoom or in person in Adelaide. Using your baseline diagnostic data and live Mic-Check App scoring, Tom Hendrick trains your Repeat and Count frameworks until effortless delivery holds under high pressure."
          }
        },
        {
          "@type": "Question",
          "name": "Why must I complete a THPS Speech Assessment before enrolling?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because the THPS Performance Plan is tailored to your exact speaking bottlenecks, every client begins with the free 1-hour THPS Speech Assessment. Measuring your SAMS pressure profile, VVIQ imagery preference, Vocal Inhibition, and baseline WPM ensures your 4-week curriculum targets the right mechanical gaps."
          }
        },
        {
          "@type": "Question",
          "name": "Can I complete the THPS Performance Plan online or in Adelaide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can complete the THPS Performance Plan either globally online via Zoom or in person at our Adelaide Training Centre at Suite 110, 147 Pirie Street. Both options integrate live Mic-Check App data tracking, structured speaking drills, and 1 year of Member Portal access."
          }
        }
      ]
    }
  ]
}
```

**Headings:**
- H1: The THPS Performance Plan
- H2: Premium Online Speech Coaching
- H3: Josh C &mdash; Lab Researcher (4-Week THPS Performance Plan)
- H2: Overcome Skill Inhibition with Data-Driven Executive Training
- H3: Watch a Live THPS Performance Plan Session
- H3: See the Math Behind the Theory
- H2: A 4-Week Online Path to Effortless Delivery Under Pressure
- H3: Breaking Inhibition & Building Constraints
- H3: Self-Regulation & Co-Regulation
- H3: Mastering Word Association
- H3: Effortless Delivery Under Pressure
- H3: Flexible Delivery Modes
- H2: Frequently Asked Questions
- H3: Unlock the Performance Plan

---

## File: /website/services/thps-speech-assessment.html

**Title:** Book Your Free THPS Speech Assessment | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.tomhendrick.com/services/thps-speech-assessment#service",
      "name": "Free 1-Hour THPS Speech Assessment",
      "description": "A 5-step data-driven vocal and cognitive diagnostic to measure presentation anxiety, unscripted fluency, and vocal inhibition.",
      "provider": {
        "@id": "https://www.tomhendrick.com/#org"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "AUD",
        "availability": "https://schema.org/InStock"
      },
      "potentialAction": {
        "@type": "ReserveAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.tomhendrick.com/services/thps-speech-assessment",
          "inLanguage": "en-AU",
          "actionPlatform": [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform"
          ]
        },
        "result": {
          "@type": "Reservation",
          "name": "THPS Speech Assessment Booking"
        }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is the 1-hour THPS Speech Assessment really free?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The 1-hour THPS Speech Assessment is completely free with no obligation to purchase coaching. You leave the session with your measured baseline metrics across SAMS pressure, VVIQ imagery preference, Vocal Inhibition, WPM, and cognitive load thresholds."
          }
        },
        {
          "@type": "Question",
          "name": "What happens during the THPS Speech Assessment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "During the 60-minute Google Meet session, Tom Hendrick guides you through five structured exercises: the SAMS Test, the VVIQ Test, the Vocal Inhibition Test, the Image-Based Speaking Test, and the Rules-Based Speaking Test using the Mic-Check App."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need special software for the online THPS Speech Assessment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No special downloads are required. You only need a Google Chrome or modern desktop browser, a working microphone, and your Google Meet link. All vocal measurements run directly inside the browser-based Mic-Check App during your session."
          }
        }
      ]
    }
  ]
}
```

**Headings:**
- H1: Book Your Free THPS Speech Assessment
- H2: Tom Hendrick
- H3: 1-Hour Diagnostic
- H3: Select Date
- H3: Available Times
- H3: Confirm Details
- H3: Booking Confirmed!
- H3: The SAMS Test (Sympathetic Adreno-medullary System) &rarr;
- H3: The VVIQ (Vividness of Visual Imagery Questionnaire) &rarr;
- H3: The Vocal Inhibition Test &rarr;
- H3: The Image-Based Speaking Test &rarr;
- H3: The Rules-Based Speaking Test &rarr;
- H3: Your Blueprint for Effortless Speaking
- H2: Frequently Asked Questions
- H3: Ready to Map Your Metrics?

---

## File: /website/terms.html

**Title:** Terms of Service | Tom Hendrick Public Speaking

**Headings:**
- H1: Terms of Service
- H2: Quick Answers (FAQ)
- H3: What are the payment terms for THPS coaching?
- H3: What is the cancellation policy for a THPS Speech Assessment?
- H3: Who owns the intellectual property of my coaching sessions?
- H2: Formal Services Agreement
- H3: 1. Scope of Services
- H3: 2. Fees and Subscriptions
- H3: 3. Cancellations, Rescheduling, and Refunds
- H3: 4. Intellectual Property
- H3: 5. Confidentiality
- H3: 6. Guarantees and Limitation of Liability
- H3: 7. Governing Law

---

## File: /website/tools/cognitive-simulator.html

**Title:** THPS Skill Acquisition & Cognitive Capacity Simulator

**Schema 1:**
```json
{
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://www.tomhendrick.com/tools/cognitive-simulator#software",
    "name": "THPS Cognitive Capacity Simulator",
    "url": "https://www.tomhendrick.com/tools/cognitive-simulator",
    "operatingSystem": "Web Browser",
    "applicationCategory": "EducationalApplication",
    "description": "An interactive educational simulator mapping cognitive load against skill acquisition using the Juggler Model and Reverse S-Curve to diagnose Skill Inhibition.",
    "author": {
      "@id": "https://www.tomhendrick.com/#person"
    },
    "provider": {
      "@id": "https://www.tomhendrick.com/#org"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "AUD",
      "availability": "https://schema.org/InStock"
    }
  }
```

**Headings:**
- H1: Cognitive Load vs. Skill Acquisition
- H2: Speaking Skills Bank
              (1 selected)

---

