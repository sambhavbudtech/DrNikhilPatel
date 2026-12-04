import websiteData from "@/data/websiteData";

const blogArticles = [
  {
    slug: "understanding-ards",
    category: "Critical care",
    title: "Understanding ARDS: Acute Respiratory Distress Syndrome",
    excerpt:
      "Learn what causes ARDS, how to recognise early warning signs, and the modern intensive-care approaches used to support recovery.",
    image: websiteData.images.blogImages.blogArds,
    imageAlt: "Illustration of the lungs and air sacs affected by ARDS",
    readingTime: "6 min read",
    sections: [
      {
        heading: "What Is ARDS?",
        paragraphs: [
          "Acute Respiratory Distress Syndrome (ARDS) is a life-threatening form of respiratory failure. It occurs when inflammation causes fluid to leak into the tiny air sacs (alveoli) of the lungs, preventing enough oxygen from reaching the bloodstream. Despite advances in intensive-care medicine, ARDS still carries significant risks: mortality rates range from 30% to 40%, depending on age, underlying illness, and how quickly treatment begins.",
        ],
      },
      {
        heading: "Common Triggers",
        bullets: [
          "Pneumonia or severe viral infections (e.g., influenza, COVID-19)",
          "Sepsis — widespread infection in the blood",
          "Major trauma or burns",
          "Aspiration of gastric contents",
          "Pancreatitis, massive transfusion, or near-drowning incidents",
        ],
      },
      {
        heading: "Early Warning Signs",
        paragraphs: [
          "Rapid breathing, severe shortness of breath, low oxygen saturation, and low blood pressure may appear within 12–48 hours of the triggering event. A chest X-ray typically shows diffuse “white-out” shadows.",
        ],
      },
      {
        heading: "Modern Treatment Approach at Advanced Hospital",
        steps: [
          {
            title: "Protective Mechanical Ventilation",
            text: "Low tidal volumes and moderate PEEP help prevent further lung injury.",
          },
          {
            title: "Prone-Positioning",
            text: "Rotating the patient onto their stomach improves ventilation/perfusion matching.",
          },
          {
            title: "Neuromuscular Blockade & Sedation",
            text: "This allows the patient to synchronise with the ventilator in severe cases.",
          },
          {
            title: "ECMO (Extracorporeal Membrane Oxygenation)",
            text: "Our ICU offers bedside veno-venous ECMO for refractory ARDS.",
          },
          {
            title: "Precision Fluid Management",
            text: "A conservative fluid strategy helps reduce pulmonary edema.",
          },
          {
            title: "Treat the Root Cause",
            text: "Targeted antibiotics, antivirals, or surgery may be used for trauma-related injuries.",
          },
        ],
      },
      {
        quote:
          "Early referral to a centre experienced in ECMO can increase survival in very severe ARDS.",
        quoteBy: "Dr. Nikhil Patel",
      },
      {
        heading: "Long-Term Recovery & Outlook",
        paragraphs: [
          "Many survivors experience muscle weakness, fatigue, or mild reductions in lung capacity for months. Our multidisciplinary rehab program—including physiotherapy, nutrition counselling, and psychological support—helps patients regain strength and quality of life.",
        ],
      },
    ],
  },
  {
    slug: "ventilator-care-guide",
    category: "Patient & family guide",
    title: "Ventilator Care: What Patients and Families Should Know",
    excerpt:
      "A clear guide to why ventilators are used, the types of support available, and what families can expect during recovery.",
    image: websiteData.images.blogImages.blogVentilator,
    imageAlt: "Patient receiving support from a mechanical ventilator in an ICU",
    readingTime: "7 min read",
    sections: [
      {
        heading: "Why Ventilators Are Used",
        paragraphs: [
          "Medical professionals use ventilators when a patient’s lungs cannot work effectively on their own. Ventilators deliver oxygen-rich air and remove carbon dioxide from the body. Doctors commonly prescribe ventilator support for several critical conditions:",
        ],
        bullets: [
          "Severe pneumonia or ARDS",
          "Stroke or head injury that causes loss of airway reflexes",
          "Major surgery requiring general anaesthesia",
          "Neuromuscular disorders (e.g., Guillain–Barré syndrome)",
        ],
      },
      {
        heading: "Types of Ventilatory Support",
        subsections: [
          {
            heading: "1. Non-Invasive Ventilation (NIV)",
            paragraphs: [
              "Medical teams often try BiPAP/CPAP masks first. Doctors typically use this approach for COPD or OSA exacerbations. This method allows patients to breathe more comfortably without invasive procedures.",
            ],
          },
          {
            heading: "2. Conventional Mechanical Ventilation",
            paragraphs: [
              "When necessary, doctors insert an endotracheal tube that connects to a ventilator. The machine provides controlled breaths to support the patient’s respiratory system, while medical staff monitor the process continuously.",
            ],
          },
          {
            heading: "3. High-Frequency Oscillatory Ventilation",
            paragraphs: [
              "In specialized cases, doctors use very fast, small-volume breaths. Medical teams reserve this technique for certain paediatric or refractory cases, and it requires expert monitoring and management.",
            ],
          },
        ],
      },
      {
        heading: "Family FAQs",
        subsections: [
          {
            heading: "Will it hurt?",
            paragraphs: [
              "Medical teams keep patients sedated for comfort during ventilation. Doctors and nurses monitor pain and anxiety levels continuously, keeping patient comfort a top priority throughout treatment.",
            ],
          },
          {
            heading: "How long do patients need ventilation?",
            paragraphs: [
              "The duration varies significantly depending on the patient’s condition. Some patients need support for only 24 hours after surgery, while others with severe lung injury may require weeks of assistance. Medical teams assess readiness for weaning daily to minimize ventilation time.",
            ],
          },
        ],
      },
      {
        heading: "Complication Prevention",
        paragraphs: ["To ensure patient safety, medical teams implement several prevention protocols:"],
        bullets: [
          "Strict sterile suctioning to reduce infection risk",
          "Elevating the head-end at 30–45° to prevent aspiration",
          "Daily sedation breaks and physiotherapy to avoid muscle weakness",
          "Continuous vital-sign monitoring to detect early complications",
        ],
      },
      {
        heading: "Weaning & Extubation Process",
        subsections: [
          {
            heading: "Assessment Phase",
            paragraphs: [
              "Once oxygenation stabilizes and spontaneous breathing becomes adequate, doctors begin the weaning process. The medical team initially performs a Spontaneous Breathing Trial (SBT) to test the patient’s readiness.",
            ],
          },
          {
            heading: "Decision Making",
            paragraphs: [
              "If the SBT proves successful, doctors proceed with extubation. If extubation fails repeatedly, the team considers tracheostomy for long-term ventilation. Throughout this process, doctors carefully monitor patient progress and adjust treatment plans accordingly.",
            ],
          },
          {
            heading: "Ongoing Support",
            paragraphs: [
              "After successful extubation, medical teams continue monitoring patients closely. Respiratory therapists provide breathing exercises and support, and doctors ensure patients maintain stable breathing before discharge planning begins.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "prevent-manage-hypertension",
    category: "Heart health",
    title: "5 Essential Tips to Prevent and Manage Hypertension",
    excerpt:
      "Five practical lifestyle steps that can support healthier blood pressure, alongside regular monitoring and professional guidance.",
    image: websiteData.images.blogImages.blogHypertension,
    imageAlt: "Medical illustration about hypertension and blood pressure",
    readingTime: "6 min read",
    sections: [
      {
        paragraphs: [
          "Hypertension, commonly known as high blood pressure, affects millions worldwide and significantly increases the risk of heart disease, stroke, and kidney problems. Understanding how to prevent and manage hypertension through lifestyle modifications is crucial for maintaining optimal cardiovascular health.",
        ],
      },
      {
        heading: "1. Reduce Sodium Intake for Better Blood Pressure Control",
        paragraphs: [
          "Excessive sodium consumption causes your body to retain water, which increases blood volume and elevates blood pressure. Limit your daily salt intake to less than 5 grams (approximately 1 teaspoon) to help manage hypertension effectively. This simple dietary change can significantly impact your cardiovascular health.",
        ],
      },
      {
        heading: "2. Incorporate Regular Physical Activity",
        paragraphs: [
          "Regular exercise is one of the most effective ways to lower blood pressure naturally. Aim for 150 minutes of moderate-intensity exercise weekly, such as:",
        ],
        bullets: ["Brisk walking", "Cycling", "Swimming", "Dancing"],
        trailingParagraphs: [
          "Studies show that consistent physical activity can reduce systolic blood pressure by 4–9 mm Hg, making it a powerful tool in hypertension prevention and management.",
        ],
      },
      {
        heading: "3. Achieve and Maintain a Healthy Weight",
        paragraphs: [
          "Weight management plays a crucial role in blood pressure control. Every kilogram of weight loss can reduce systolic pressure by approximately 1 mm Hg. Combine a balanced, nutrient-rich diet with strength training exercises for optimal results in managing hypertension.",
        ],
      },
      {
        heading: "4. Limit Alcohol Consumption and Eliminate Smoking",
        paragraphs: ["For effective hypertension management:"],
        bullets: [
          "Men should limit alcohol to no more than 2 standard drinks per day",
          "Women should limit consumption to 1 standard drink per day",
          "Smoking cessation is important, as nicotine causes immediate spikes in blood pressure and damages blood vessels. Cardiovascular health improvements begin within weeks of quitting.",
        ],
      },
      {
        heading: "5. Implement Stress Management Techniques",
        paragraphs: [
          "Chronic stress contributes to elevated blood pressure through increased cortisol production. Effective stress management strategies for hypertension include:",
        ],
        bullets: [
          "Yoga and meditation practices",
          "Ensuring 7–8 hours of quality sleep nightly",
          "Deep breathing exercises",
          "Regular relaxation techniques",
        ],
      },
      {
        heading: "Long-Term Hypertension Management Success",
        paragraphs: [
          "Successful hypertension control requires a comprehensive approach beyond lifestyle modifications. Regular medical check-ups, medication adherence when prescribed, and self-monitoring with a home blood pressure cuff are essential components of long-term management.",
        ],
        subsections: [
          {
            heading: "The Importance of Consistent Monitoring",
            paragraphs: ["Home blood pressure monitoring allows you to:"],
            bullets: [
              "Track your progress over time",
              "Identify patterns and triggers",
              "Ensure medication effectiveness",
              "Provide valuable data to your healthcare provider",
            ],
          },
        ],
      },
      {
        heading: "Take Action Against Hypertension Today",
        paragraphs: [
          "Preventing and managing hypertension doesn’t require dramatic lifestyle overhauls. Small, consistent changes in diet, exercise, and stress management can yield significant improvements in blood pressure control. The key is starting today and maintaining these healthy habits long-term.",
          "Hypertension management is most effective when combining lifestyle modifications with professional medical guidance. Regular consultations with your healthcare provider ensure your treatment plan remains optimal for your individual needs.",
          "Ready to take control of your blood pressure? Schedule a comprehensive blood pressure evaluation to develop your personalized hypertension management plan.",
        ],
      },
    ],
  },
];

export default blogArticles;
