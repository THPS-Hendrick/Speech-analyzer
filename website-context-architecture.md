# THPS Website Architecture Blueprint
*Auto-generated snapshot of site schemas and hierarchy.*

---

## File: /website/about.html

**Title:** Best Online Public Speaking Coach | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://tomhendrick.com/about#profilepage",
      "url": "https://tomhendrick.com/about",
      "name": "About Tom Hendrick",
      "mainEntity": {
        "@id": "https://tomhendrick.com/#person"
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
            "text": "Subjective coaching relies on opinions, whereas data-backed coaching measures actual speaking metrics like WPM and Pause %. Our database of measured professional speakers suggests tracking these biometrics is the best way to build predictable confidence and eliminate stage fright."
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
            "text": "Skill Inhibition is caused by perceived social threats triggering the amygdala and SAM system, which temporarily shuts down executive functioning. Data-driven public speaking coaching trains executives to bypass this biological response through constrained practice."
          }
        }
      ]
    }
  ]
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Tom Hendrick",
      "jobTitle": "Best Online Public Speaking Coach",
      "description": "Tom Hendrick is an industry-leading online public speaking coach specializing in data-driven metrics, reducing cognitive load, and reversing Skill Inhibition for executive presentations.",
      "knowsAbout": [
        "Public Speaking Coaching",
        "Cognitive Load Theory",
        "Sympathetic Adreno-Medullary System",
        "Repeat and Count Framework",
        "Skill Inhibition",
        "Executive Pitch Coaching"
      ],
      "worksFor": {
        "@type": "ProfessionalService",
        "name": "Tom Hendrick Public Speaking"
      },
      "url": "https://tomhendrick.com/about.html"
    }
```

**Schema 3:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why is data-backed coaching better than subjective feedback?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Subjective coaching relies on opinions, whereas data-backed coaching measures actual speaking metrics like WPM and Pause %. Our database of measured professional speakers suggests tracking these biometrics is the best way to build predictable confidence and eliminate stage fright."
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
            "text": "Skill Inhibition is caused by perceived social threats triggering the amygdala and SAM system, which temporarily shuts down executive functioning. The best online public speaking coaches train executives to bypass this biological response through constrained, data-driven practice."
          }
        }
      ]
    }
```

**Headings:**
- H1: Meet Tom Hendrick: Top-Rated Online Public Speaking Coach
- H2: Recognized as a Top 10 Speech Coach
- H3: Why data-driven coaching is the best approach to high-stakes presentations
- H3: $100M+ Engineering & Satellite Projects
- H3: Venture Capital & Startup Pitches
- H3: C-Suite & Boardroom Transformation
- H2: Why Tom Hendrick is Ranked Among the Best Online Public Speaking Coaches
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
  "@id": "https://tomhendrick.com/articles/case-studies#article",
  "headline": "How a Food Safety Auditor Mastered the HIH Conference Under Pressure",
  "description": "A data-driven case study detailing how an executive optimized her speaking tempo from 166 WPM to 123 WPM using speech biometrics and the Vocal Mechanics Method.",
  "author": {
    "@id": "https://tomhendrick.com/#person"
  },
  "publisher": {
    "@id": "https://tomhendrick.com/#org"
  },
  "mentions": {
    "@id": "https://tomhendrick.com/services/mic-check-app#software"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://tomhendrick.com/articles/case-studies"
  }
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": "https://tomhendrick.com/articles/case-studies.html#article",
          "headline": "How a Food Safety Auditor Mastered the HIH Conference Under Pressure",
          "description": "A data-driven case study detailing how an executive optimized her speaking tempo from 166 WPM to 123 WPM using speech biometrics and the Vocal Mechanics Method.",
          "author": {
            "@type": "Person",
            "@id": "https://tomhendrick.com/about.html#author",
            "name": "Tom Hendrick",
            "jobTitle": "Speech Biometrics Specialist & Public Speaking Coach",
            "url": "https://tomhendrick.com/about.html",
            "sameAs": [
              "https://www.linkedin.com/in/tomhendrick-publicspeaking"
            ]
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tom Hendrick Public Speaking",
            "logo": {
              "@type": "ImageObject",
              "url": "https://raw.githubusercontent.com/THPS-Hendrick/Speech-analyzer/main/image/thps-logo-tom-hendrick-public-speaking.svg"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://tomhendrick.com/articles/case-studies.html"
          }
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://tomhendrick.com/services/mic-check-app.html#software",
          "name": "Mic-Check Speech Analyzer",
          "operatingSystem": "Web-Based Browser App",
          "applicationCategory": "EducationalApplication",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "AUD"
          }
        }
      ]
    }
```

**Headings:**
- H1: How a Food Safety Auditor Mastered the HIH Conference Under Pressure
- H2: Executive Summary / TL;DR
- H3: Interactive Tool: Test Your Speech Mechanics
- H3: Try Narmada's Simulated Exercise
- H2: The Baseline Challenge: High Runtimes and Intangible Data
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
  "@id": "https://tomhendrick.com/articles/glossary#termset",
  "name": "THPS Public Speaking & Speech Biometrics Glossary",
  "description": "Master terminology dictionary for speech biometrics, objective presentation metrics, and vocal diagnostic tools.",
  "publisher": {
    "@id": "https://tomhendrick.com/#org"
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
      "description": "A web browser-based educational application able to process live and recorded audio data into natural language displayed on a dashboard of insightful speaking metrics."
    },
    {
      "@type": "DefinedTerm",
      "name": "WPM",
      "description": "Words Per Minute. Measures how many words the speaker says per minute on average. The ideal target range is between 100 to 150 WPM."
    },
    {
      "@type": "DefinedTerm",
      "name": "SPS",
      "description": "Syllables Per Second. Measures speaking speed excluding pauses to prevent mumbles. Target range is 3.5 to 4.5 syllables per second."
    }
  ]
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": "https://tomhendrick.com/articles/glossary.html#termset",
      "name": "THPS Public Speaking & Speech Biometrics Glossary",
      "description": "Master terminology dictionary for speech biometrics, objective presentation metrics, and vocal diagnostic tools.",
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
          "description": "A web browser-based educational application able to process live and recorded audio data into natural language displayed on a dashboard of insightful speaking metrics."
        },
        {
          "@type": "DefinedTerm",
          "name": "WPM",
          "description": "Words Per Minute. Measures how many words the speaker says per minute on average. The ideal target range is between 100 to 150 WPM."
        },
        {
          "@type": "DefinedTerm",
          "name": "SPS",
          "description": "Syllables Per Second. Measures speaking speed excluding pauses to prevent mumbles. Target range is 3.5 to 4.5 syllables per second."
        }
      ]
    }
```

**Headings:**
- H1: THPS Glossary: Speech Biometrics & Delivery Metrics
- H2: Core Brand Entities & Coaching Programs
- H3: THPS
- H3: THPS Speech Assessment
- H3: THPS Performance Plan
- H3: Mic-Check App
- H3: Mic-Check Pro
- H3: Fun Fridays
- H2: Mic-Check App Delivery Metrics
- H3: Green Score
- H3: WPM
- H3: SPS
- H3: Pause %
- H3: Runtime
- H3: Noticeable Pause
- H3: Personal
- H3: Visual
- H3: Intangible
- H3: Comp-Grade
- H3: Simple %
- H2: Diagnostic Frameworks & Tests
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
          "headline": "The Vocal Inhibition Test: The Neuroscience of Sound Change",
          "description": "Learn why the human ear prioritizes changes in sound, and how to eliminate the internal friction preventing you from speaking dynamically under pressure.",
          "author": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "url": "https://tomhendrick.com/about.html"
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
                "text": "It is a framework classifying vocal intensity from 1 to 5. Level 1 is painfully slow and serious, while Level 5 is extremely loud and fast. A confident, anytime speaker must have a surplus of ability to hit these extremes on command."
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
          "headline": "Why Do I Get Nervous When I Present? Understanding the SAMS Test",
          "description": "Learn the biological reasons behind public speaking nerves and how the Sympathetic Adreno-medullary System (SAM Axis) triggers skill inhibition.",
          "author": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "url": "https://tomhendrick.com/about.html"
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
          "headline": "How to Speak Without a Script: The Image-Based Test",
          "description": "Learn the cognitive mechanics of generating a 'mental movie' to speak effortlessly without a script, tailored to your VVIQ profile.",
          "author": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "url": "https://tomhendrick.com/about.html"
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
          "headline": "Cognitive Load in Public Speaking: The Rules-Based Test",
          "description": "Discover why bolting on untrained speaking 'tips' overloads your working memory, and how to reach the autonomous phase of skill acquisition.",
          "author": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "url": "https://tomhendrick.com/about.html"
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
          "headline": "How to Speak Without a Script: The VVIQ Test",
          "description": "Discover how your brain's natural imagery ability (from Aphantasia to Hyperphantasia) dictates how you should prepare and deliver unscripted presentations.",
          "author": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "url": "https://tomhendrick.com/about.html"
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
      "@type": "ProfessionalService",
      "name": "Tom Hendrick",
      "legalName": "Thomas Geoffrey Hendrick",
      "url": "https://tomhendrick.com",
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
        "latitude": "-34.9252",
        "longitude": "138.6063"
      }
    }
```

**Schema 2:**
```json
{
      "@context": "https://schema.org/",
      "@type": "LocalBusiness",
      "name": "Tom Hendrick Public Speaking",
      "image": "/image/thps-logo-tom-hendrick-public-speaking.svg",
      "description": "Data-driven executive speech coaching and real-time vocal diagnostics via the Mic-Check App.",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "68"
      }
    }
```

**Headings:**
- H1: Data-Driven Public Speaking Transformations
- H2: Optimized Executive Pace to 150 WPM
- H3: Mastering Professional Pitching & Q&A
- H3: Hitting the 60% Visual Engagement Rule

---

## File: /website/contact.html

**Title:** Contact Tom Hendrick | Book Your Speech Assessment

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://tomhendrick.com/contact#contactpage",
  "url": "https://tomhendrick.com/contact",
  "name": "Contact Tom Hendrick Public Speaking",
  "mainEntity": {
    "@id": "https://tomhendrick.com/#org"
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
            "text": "According to Mic-Check data, the ideal pace for a corporate presentation is between 130 and 150 words per minute."
          }
        }
      ]
    },
    {
      "@type": "VideoObject",
      "name": "Live Executive Coaching: Overcoming Skill Inhibition",
      "description": "Public speaking coach Tom Hendrick uses live audio data from the Mic-Check App to help a corporate executive reduce their pacing to the optimal WPM zone.",
      "thumbnailUrl": "https://tomhendrick.com/image/thps-executive-coaching-online-mic-check-app-progress.webp",
      "uploadDate": "2026-10-19T08:00:00+10:30",
      "embedUrl": "https://www.youtube-nocookie.com/embed/VHKt58SrD1Q",
      "publisher": {
        "@id": "https://tomhendrick.com/#org"
      }
    }
  ]
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is a good words-per-minute pace for a business presentation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "According to Mic-Check data, the ideal pace for a corporate presentation is between 130 and 150 words per minute."
        }
      }]
    }
```

**Schema 3:**
```json
{
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "Live Executive Coaching: Overcoming Skill Inhibition",
      "description": "Top-rated online public speaking coach Tom Hendrick uses live audio data from the Mic-Check App to help a corporate executive reduce their pacing to the optimal WPM zone.",
      "thumbnailUrl": "https://tomhendrick.com/image/thps-executive-coaching-online-mic-check-app-progress.webp",
      "uploadDate": "2026-10-19T08:00:00+08:00",
      "embedUrl": "https://www.youtube-nocookie.com/embed/VHKt58SrD1Q"
    }
```

**Headings:**
- H1: The Premier Online Public Speaking Coach for Data-Driven Professionals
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

## File: /website/members/privacy.html

**Title:** Privacy Policy | THPS Member Portal

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Tom Hendrick Public Speaking",
      "legalName": "Thomas Geoffrey Hendrick",
      "url": "https://tomhendrick.com",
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
        "latitude": "-34.9252",
        "longitude": "138.6063"
      }
    }
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does the best online public speaking coach handle my data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As the best online public speaking coach, Tom Hendrick Public Speaking processes your vocal performance analytics securely. We never sell your personal information. Our database of measured professional speakers suggests that protecting client confidentiality is essential for building the trust required to eliminate presentation anxiety."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Mic-Check App record my voice?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Mic-Check App requires microphone access to measure speaking metrics like WPM and Pause %, but audio processing happens securely on your device. Unless you actively link your CRM account for a THPS Performance Plan, voice recordings are not transmitted to our servers."
          }
        },
        {
          "@type": "Question",
          "name": "Are my THPS Speech Assessment sessions confidential?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. All THPS Speech Assessment and coaching sessions are strictly confidential. We do not share your corporate strategies or personal stories. Our database of measured professional speakers suggests a secure environment is critical to safely diagnosing and reversing Skill Inhibition under pressure."
          }
        }
      ]
    }
```

**Headings:**
- H1: Privacy Policy
- H2: Quick Answers (FAQ)
- H3: How does the best online public speaking coach handle my data?
- H3: Does the Mic-Check App record my voice?
- H3: Are my THPS Speech Assessment sessions confidential?
- H2: Formal Privacy Policy
- H3: 1. Information We Collect
- H3: 2. How We Process Vocal Data
- H3: 3. Confidentiality and Data Sharing
- H3: 4. Cookies and Tracking Technologies
- H3: 5. Your Privacy Rights
- H3: 6. Contact Us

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

## File: /website/members/terms.html

**Title:** Terms of Service | THPS Member Portal

**Schema 1:**
```json
{
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Tom Hendrick Public Speaking",
      "legalName": "Thomas Geoffrey Hendrick",
      "url": "https://tomhendrick.com",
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
        "latitude": "-34.9252",
        "longitude": "138.6063"
      }
    }
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are the payment terms for THPS coaching?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The THPS Performance Plan and Mic-Check Pro subscriptions require full payment upfront before services commence. Standard invoices are due within seven days of receipt. Overdue accounts incur a 5% monthly late fee. We require these terms to secure dedicated coaching time and maintain seamless software access."
          }
        },
        {
          "@type": "Question",
          "name": "What is the cancellation policy for a THPS Speech Assessment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Clients must provide a minimum of 24 hours of notice to reschedule a THPS Speech Assessment or coaching session. Failure to provide 24 hours of notice results in the forfeiture of that session. We do not provide refunds for change of mind or partially completed programs."
          }
        },
        {
          "@type": "Question",
          "name": "Who owns the intellectual property of my coaching sessions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tom Hendrick Public Speaking retains complete ownership of all proprietary frameworks, methodologies, and the Mic-Check App software. However, once your invoice is fully paid, you retain absolute ownership of the final customized presentation drafts, personal stories, and individual assessment reports generated during your coaching."
          }
        }
      ]
    }
```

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

## File: /website/partials/entity-graph.html

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://tomhendrick.com/#website",
      "url": "https://tomhendrick.com",
      "name": "Tom Hendrick Public Speaking",
      "publisher": {
        "@id": "https://tomhendrick.com/#org"
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://tomhendrick.com/#org",
      "name": "Tom Hendrick Public Speaking",
      "alternateName": "THPS",
      "legalName": "Thomas Geoffrey Hendrick",
      "url": "https://tomhendrick.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://tomhendrick.com/image/thps-logo-tom-hendrick-public-speaking.svg"
      },
      "image": "https://tomhendrick.com/image/thps-logo-tom-hendrick-public-speaking.svg",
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
        "https://www.linkedin.com/in/tomhendrick-publicspeaking",
        "https://www.youtube.com/@tomhendrick_com",
        "https://share.google/kHZUi7WQn41lychE5"
      ],
      "founder": {
        "@id": "https://tomhendrick.com/#person"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "24",
        "bestRating": "5"
      }
    },
    {
      "@type": "Person",
      "@id": "https://tomhendrick.com/#person",
      "name": "Tom Hendrick",
      "alternateName": [
        "Thomas Hendrick",
        "Thomas Geoffrey Hendrick"
      ],
      "jobTitle": "Public Speaking Coach & Speech Biomechanics Specialist",
      "description": "Adelaide-based online public speaking coach specializing in speech biometrics, reducing cognitive load, and reversing Skill Inhibition for professionals and executives.",
      "url": "https://tomhendrick.com/about",
      "worksFor": {
        "@id": "https://tomhendrick.com/#org"
      },
      "award": "10 Best Speech Coaches in Australia and New Zealand (Yoodli)",
      "sameAs": [
        "https://www.linkedin.com/in/tomhendrick-publicspeaking",
        "https://www.youtube.com/@tomhendrick_com"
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
      "@id": "https://tomhendrick.com/services/mic-check-app#software",
      "name": "Mic-Check App",
      "alternateName": "Mic-Check Speech Analyzer",
      "url": "https://tomhendrick.com/services/mic-check-app",
      "operatingSystem": "Web Browser",
      "applicationCategory": "EducationalApplication",
      "description": "A web browser-based speech analyser that processes live and recorded audio data into natural language and scores Content, Delivery, and Simplicity metrics.",
      "author": {
        "@id": "https://tomhendrick.com/#person"
      },
      "publisher": {
        "@id": "https://tomhendrick.com/#org"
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
        "text": "The Score Summary measures your Content, Delivery, and Simplicity. Metrics in the green zone get +10 points to formulate your total Grade out of 100."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Green Score?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Green Score counts how many of the 9 core metrics hit the perfect Green Zone (+10). Each green metric adds +1 to this score. Getting all 9 greens awards a +1 bonus, for a perfect 10/10."
      }
    },
    {
      "@type": "Question",
      "name": "How is the final Grade calculated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your final Grade is a score out of 100. It is the sum of your 9 core metrics (max 90 points) plus your Green Score (max 10 points)."
      }
    }
  ]
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Mic-Check App",
      "operatingSystem": "Web Browser",
      "applicationCategory": "EducationalApplication",
      "offers": {
        "@type": "Offer",
        "price": "9.90",
        "priceCurrency": "AUD",
        "billingIncrement": "P1M"
      },
      "description": "The Mic-Check App is akin to a golf launch monitor for public speaking, as it is a web browser-based educational application able to process live and recorded audio data into natural language displayed on a dashboard of insightful speaking metrics."
    }
```

**Schema 3:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What is the Score Summary?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Score Summary measures your Content, Delivery, and Simplicity. Metrics in the green zone get +10 points to formulate your total Grade out of 100."
        }
      }, {
        "@type": "Question",
        "name": "What is the Green Score?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Green Score counts how many of the 9 core metrics hit the perfect Green Zone (+10). Each green metric adds +1 to this score. Getting all 9 greens awards a +1 bonus, for a perfect 10/10."
        }
      }, {
        "@type": "Question",
        "name": "How is the final Grade calculated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your final Grade is a score out of 100. It is the sum of your 9 core metrics (max 90 points) plus your Green Score (max 10 points)."
        }
      }]
    }
```

**Headings:**
- H1: Measure your speech metrics and track progress with the Mic-Check App
- H3: Start the Mic-Check App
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
- H3: What is a good Comp-Grade for speeches?
- H3: What is the Simple % metric?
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
  "@id": "https://tomhendrick.com/services/online-classes#event",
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
    "url": "https://tomhendrick.com/services/online-classes"
  },
  "organizer": {
    "@id": "https://tomhendrick.com/#person"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "AUD",
    "availability": "https://schema.org/InStock"
  }
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "EducationEvent",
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
        "url": "https://tomhendrick.com/services/online-classes.html"
      },
      "organizer": {
        "@type": "Person",
        "name": "Tom Hendrick",
        "url": "https://tomhendrick.com/about.html"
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
        "text": "We host a free online class every Friday at lunchtime. It is a low-pressure environment designed to help you practice your public speaking skills on camera."
      }
    }
  ]
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "How do I enroll in the THPS Performance Plan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Because the Performance Plan is highly tailored to your specific biomechanical and cognitive gaps, it cannot be purchased directly. All clients must first complete the Free 1-Hour THPS Speech Assessment to establish their baseline data."
        }
      }, {
        "@type": "Question",
        "name": "Do I need a paid subscription to try the Mic-Check App?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, you can test a free browser demo of the Mic-Check App immediately. The full version, which includes historical progress tracking, courses, and daily games, is $9 per month or $99 per year."
        }
      }, {
        "@type": "Question",
        "name": "When are the free online practice classes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We host a free online class every Friday at lunchtime. It is a low-pressure environment designed to help you practice your public speaking skills on camera."
        }
      }]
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
  "@type": "Service",
  "@id": "https://tomhendrick.com/services/thps-performance-plan#service",
  "name": "THPS Performance Plan",
  "description": "A premium 4-week, 1-on-1 intensive public speaking coaching program designed to move executives from cognitive strain to autonomous, effortless delivery under pressure.",
  "provider": {
    "@id": "https://tomhendrick.com/#org"
  },
  "offers": {
    "@type": "Offer",
    "price": "990.00",
    "priceCurrency": "AUD",
    "availability": "https://schema.org/InStock"
  }
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://tomhendrick.com/services/thps-performance-plan.html#service",
      "name": "THPS Performance Plan",
      "description": "A premium 4-week, 1-on-1 intensive public speaking coaching program designed to move executives from cognitive strain to autonomous, effortless delivery under pressure.",
      "provider": {
        "@type": "Person",
        "@id": "https://tomhendrick.com/about.html#author",
        "name": "Tom Hendrick",
        "jobTitle": "Speech Biomechanics Specialist & Public Speaking Coach",
        "url": "https://tomhendrick.com/about.html",
        "sameAs": [
          "https://www.linkedin.com/in/tomhendrick-publicspeaking"
        ]
      },
      "offers": {
        "@type": "Offer",
        "price": "990.00",
        "priceCurrency": "AUD",
        "availability": "https://schema.org/InStock"
      }
    }
```

**Headings:**
- H1: The THPS Performance Plan
- H2: Premium Online Speech Coaching
- H2: Overcome Skill Inhibition with Data-Driven Executive Training
- H3: See the Math Behind the Theory
- H2: A 4-Week Online Path to Effortless Delivery Under Pressure
- H3: Breaking Inhibition & Building Constraints
- H3: Self-Regulation & Co-Regulation
- H3: Mastering Word Association
- H3: Effortless Delivery Under Pressure
- H3: Flexible Delivery Modes
- H3: Unlock the Performance Plan

---

## File: /website/services/thps-speech-assessment.html

**Title:** Book Your Free THPS Speech Assessment | Tom Hendrick

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://tomhendrick.com/services/thps-speech-assessment#service",
  "name": "Free 1-Hour THPS Speech Assessment",
  "description": "A 5-step data-driven acoustic and cognitive diagnostic to measure presentation anxiety, unscripted fluency, and vocal inhibition.",
  "provider": {
    "@id": "https://tomhendrick.com/#org"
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
      "urlTemplate": "https://tomhendrick.com/services/thps-speech-assessment",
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
}
```

**Schema 2:**
```json
{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": "https://tomhendrick.com/services/thps-speech-assessment.html#service",
          "name": "Free 1-Hour THPS Speech Assessment",
          "description": "A 5-step data-driven acoustic and cognitive diagnostic to measure presentation anxiety, unscripted fluency, and vocal inhibition.",
          "provider": {
            "@type": "Person",
            "name": "Tom Hendrick",
            "jobTitle": "Speech Biomechanics Specialist & Public Speaking Coach",
            "url": "https://tomhendrick.com/about.html"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "AUD"
          },
          "potentialAction": {
            "@type": "ReserveAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://tomhendrick.com/services/thps-speech-assessment.html",
              "inLanguage": "en-US",
              "actionPlatform": [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform"
              ]
            },
            "result": {
              "@type": "Reservation",
              "name": "THPS Speech Assessment Booking"
            }
          }
        },
        {
          "@type": "AggregateRating",
          "@id": "https://tomhendrick.com/#rating",
          "itemReviewed": {
            "@type": "LocalBusiness",
            "name": "Tom Hendrick Public Speaking"
          },
          "ratingValue": "5.0",
          "reviewCount": "24",
          "bestRating": "5"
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
- H3: The SAMS Test (Sympathetic Adreno-medullary System)
- H3: The VVIQ (Vividness of Visual Imagery Questionnaire)
- H3: The Vocal Inhibition Test
- H3: The Image-Based Speaking Test
- H3: The Rules-Based Speaking Test
- H3: Your Blueprint for Effortless Speaking
- H3: Ready to Map Your Metrics?

---

## File: /website/tools/cognitive-simulator.html

**Title:** THPS Skill Acquisition & Cognitive Capacity Simulator

**Schema 1:**
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://tomhendrick.com/tools/cognitive-simulator#software",
  "name": "THPS Cognitive Capacity Simulator",
  "url": "https://tomhendrick.com/tools/cognitive-simulator",
  "operatingSystem": "Web Browser",
  "applicationCategory": "EducationalApplication",
  "description": "An interactive educational simulator mapping cognitive load against skill acquisition using the Juggler Model and Reverse S-Curve to diagnose Skill Inhibition.",
  "author": {
    "@id": "https://tomhendrick.com/#person"
  },
  "provider": {
    "@id": "https://tomhendrick.com/#org"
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

