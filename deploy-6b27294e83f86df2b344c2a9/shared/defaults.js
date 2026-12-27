// Default site content and question sets. Shared by the browser and the server.
// The administrator can override everything here from /admin; saved versions live in the database.

export const FIELD_TYPES = {
  text: "Short text",
  textarea: "Long text",
  select: "Dropdown",
  date: "Date",
  age: "Date of birth (shows age)",
  photo: "Photo upload",
  list: "List (add as many as you like)",
  contact: "Contact methods (email / phone / reference)",
};

export const DISPLAY_TYPES = {
  section: "Section on resume",
  title: "Resume name / title",
  chip: "Tag under the name",
  hidden: "Don't show on resume",
};

function baseQuestions(g) {
  const partner = g === "man" ? "wife" : "husband";
  return {
    intro: "Fill in your details and receive an elegant, ready-to-share resume.",
    sections: [
      {
        id: "personal",
        title: "Personal details",
        fields: [
          { id: "name", label: "Full name", type: "text", required: true, display: "title" },
          { id: "birthday", label: "Date of birth", type: "age", required: true, display: "chip", width: "half" },
          { id: "location", label: "City / Country", type: "text", display: "chip", width: "half" },
          {
            id: "status",
            label: "Marriage status",
            type: "select",
            options: ["First marriage", "Second marriage", "Other"],
            display: "chip",
          },
          { id: "photo", label: "Photo (optional)", type: "photo" },
        ],
      },
      {
        id: "background",
        title: "Background",
        fields: [
          { id: "occupation", label: "Job / Occupation", type: "text", width: "half", resumeLabel: "Job / Occupation" },
          { id: "sidejob", label: "Side job (optional)", type: "text", width: "half", resumeLabel: "Side Job" },
          { id: "education", label: "Education", type: "text", resumeLabel: "Education" },
          { id: "family", label: "Family background", type: "textarea", resumeLabel: "Family Background" },
        ],
      },
      {
        id: "about",
        title: "About you",
        fields: [
          { id: "about", label: "About me (personality, hobbies, values)", type: "textarea", resumeLabel: "About Me" },
          { id: "looking", label: "What I'm looking for", type: "textarea", resumeLabel: "What I'm Looking For" },
        ],
      },
      {
        id: "preferences",
        title: "Preferences",
        fields: [
          {
            id: "pref_job",
            label: `Preferred job of ${partner} (optional)`,
            type: "text",
            resumeLabel: `Preferred job of ${partner}`,
          },
          {
            id: "prefs",
            label: "Any other preferences, as many as you like",
            type: "list",
            placeholder: "e.g. Family oriented, enjoys travel, religious level...",
            resumeLabel: "Preferences",
          },
        ],
      },
      {
        id: "contact",
        title: "Contact",
        fields: [{ id: "contact", label: "How should people contact you? (choose one or more)", type: "contact", resumeLabel: "Contact" }],
      },
    ],
  };
}

export const DEFAULT_QUESTIONS = { man: baseQuestions("man"), woman: baseQuestions("woman") };

export const DEFAULT_SITE = {
  brand: "Project by Bekesher",
  landingTitle: "Resume Builder",
  landingSubtitle: "Choose an option below to get started.",
  manTitle: "For Men",
  womanTitle: "For Women",
  footer: "Your details stay on your device. Nothing is stored unless you choose to share your resume with the Bekesher team.",
};
