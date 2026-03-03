import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "staging";

const submoduleFields: any[] = [
  {
    type: "object",
    name: "heroSection",
    label: "Hero Section",
    fields: [
      { type: "string", name: "heading", label: "Heading" },
      { type: "string", name: "gradientHeading", label: "Gradient Heading" },
      {
        type: "string",
        name: "description",
        label: "Description",
        ui: { component: "textarea" },
      },
      {
        type: "string",
        name: "microDescription",
        label: "Micro Description",
        ui: { component: "textarea" },
      },
      { type: "string", name: "centerImage", label: "Center Image" },
      { type: "string", name: "leftImage", label: "Left Image" },
      { type: "string", name: "rightImage", label: "Right Image" },
      { type: "string", name: "extremeLeftImage", label: "Extreme Left Image" },
      { type: "string", name: "extremeRightImage", label: "Extreme Right Image" },
    ],
  },
  {
    type: "object",
    name: "problemSection",
    label: "Problem Section",
    fields: [
      { type: "string", name: "heading", label: "Heading" },
      { type: "string", name: "gradientHeading", label: "Gradient Heading" },
      {
        type: "string",
        name: "problemPointers",
        label: "Problem Pointers",
        list: true,
      },
    ],
  },
  {
    type: "object",
    name: "whoExperiences",
    label: "Who Experiences",
    list: true,
    fields: [
      { type: "string", name: "title", label: "Title" },
      {
        type: "string",
        name: "description",
        label: "Description",
        ui: { component: "textarea" },
      },
      { type: "string", name: "image", label: "Image" },
    ],
  },
  {
    type: "object",
    name: "solutions",
    label: "Solutions",
    list: true,
    fields: [
      { type: "string", name: "title", label: "Title" },
      {
        type: "string",
        name: "desc",
        label: "Description",
        ui: { component: "textarea" },
      },
      { type: "string", name: "borderImage", label: "Border Image" },
      {
        type: "string",
        name: "borderClass",
        label: "Border Class",
        ui: { component: "textarea" },
      },
      { type: "string", name: "imageLight", label: "Image (Light)" },
      { type: "string", name: "imageDark", label: "Image (Dark)" },
    ],
  },
  {
    type: "string",
    name: "howWorks",
    label: "How It Works",
    list: true,
  },
  {
    type: "object",
    name: "outcomesPointers",
    label: "Outcome Pointers",
    list: true,
    fields: [
      { type: "string", name: "text", label: "Text" },
      { type: "number", name: "delay", label: "Delay" },
    ],
  },
  {
    type: "object",
    name: "statPointers",
    label: "Stat Pointers",
    list: true,
    fields: [
      { type: "number", name: "delay", label: "Delay" },
      { type: "string", name: "text", label: "Text" },
      { type: "number", name: "value", label: "Value" },
      { type: "string", name: "suffix", label: "Suffix" },
    ],
  },
];

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        name: "homepage",
        label: "Homepage",
        path: "content/homepage",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "primaryCta",
                label: "Primary CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "secondaryCta",
                label: "Secondary CTA",
                fields: [{ type: "string", name: "label", label: "Label" }],
              },
              {
                type: "object",
                name: "video",
                label: "Video",
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "url", label: "URL" },
                ],
              },
              {
                type: "object",
                name: "images",
                label: "Hero Images",
                fields: [
                  { type: "string", name: "desktop", label: "Desktop Image" },
                  { type: "string", name: "mobile", label: "Mobile Image" },
                ],
              },
              {
                type: "string",
                name: "introText",
                label: "Intro Text",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "featureHighlights",
            label: "Feature Highlights",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "items",
                label: "Items",
                list: true,
              },
              {
                type: "object",
                name: "stats",
                label: "Stats",
                list: true,
                fields: [
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "pillars",
            label: "Pillars",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "cta",
                label: "CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "tone", label: "Tone" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "howDifferent",
            label: "How Efforti is Different",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              { type: "string", name: "image", label: "Image" },
              { type: "string", name: "items", label: "Items", list: true },
            ],
          },
          {
            type: "object",
            name: "services",
            label: "Services",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "cta",
                label: "CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "About",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "cta",
                label: "CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "leaders",
                label: "Leaders",
                list: true,
                fields: [
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  { type: "string", name: "image", label: "Image" },
                  {
                    type: "string",
                    name: "problem",
                    label: "Problem",
                    ui: { component: "textarea" },
                  },
                  {
                    type: "string",
                    name: "solution",
                    label: "Solution",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "integrations",
            label: "Integrations",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "type", label: "Type" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "pricing",
            label: "Pricing",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "object",
                name: "cta",
                label: "CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "plans",
                label: "Plans",
                list: true,
                fields: [
                  { type: "string", name: "name", label: "Name" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "price", label: "Price" },
                  { type: "string", name: "priceNote", label: "Price Note" },
                  { type: "string", name: "ctaLabel", label: "CTA Label" },
                  { type: "string", name: "ctaHref", label: "CTA Href" },
                  {
                    type: "boolean",
                    name: "highlighted",
                    label: "Highlighted",
                  },
                  {
                    type: "string",
                    name: "features",
                    label: "Features",
                    list: true,
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "resourceHub",
            label: "Resource Hub",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "playbookCta",
            label: "Playbook CTA",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "object",
                name: "cta",
                label: "CTA",
                fields: [
                  { type: "string", name: "label", label: "Label" },
                  { type: "string", name: "href", label: "Href" },
                ],
              },
              {
                type: "object",
                name: "images",
                label: "Images",
                list: true,
                fields: [
                  { type: "string", name: "src", label: "Image" },
                  { type: "string", name: "alt", label: "Alt Text" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "contact",
        label: "Contact",
        path: "content/contact",
        format: "json",
        fields: [
          {
            type: "object",
            name: "form",
            label: "Contact Form",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "subheading",
                label: "Subheading",
                ui: { component: "textarea" },
              },
              { type: "string", name: "leftTitle", label: "Left Title" },
              {
                type: "string",
                name: "leftDescription",
                label: "Left Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "leftImage", label: "Left Image" },
              { type: "string", name: "formTitle", label: "Form Title" },
              {
                type: "string",
                name: "formSubtitle",
                label: "Form Subtitle",
                ui: { component: "textarea" },
              },
              { type: "string", name: "submitLabel", label: "Submit Label" },
              {
                type: "string",
                name: "successMessage",
                label: "Success Message",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "replyNote",
                label: "Reply Note",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "roleOptions",
                label: "Role Options",
                list: true,
              },
              {
                type: "string",
                name: "reasonOptions",
                label: "Reason Options",
                list: true,
              },
            ],
          },
          {
            type: "object",
            name: "channels",
            label: "Channels",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "cards",
                label: "Cards",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "buttonLabel", label: "Button Label" },
                  { type: "string", name: "buttonHref", label: "Button Href" },
                  {
                    type: "boolean",
                    name: "buttonTargetBlank",
                    label: "Open In New Tab",
                  },
                  {
                    type: "string",
                    name: "footerText",
                    label: "Footer Text",
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "location",
            label: "Location",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "subheading", label: "Subheading" },
              { type: "string", name: "cardTitle", label: "Card Title" },
              {
                type: "string",
                name: "addressLabel",
                label: "Address Label",
              },
              {
                type: "string",
                name: "address",
                label: "Address",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "hoursLabel",
                label: "Hours Label",
              },
              { type: "string", name: "hours", label: "Hours" },
              {
                type: "string",
                name: "mapEmbedUrl",
                label: "Map Embed URL",
              },
            ],
          },
        ],
      },
      {
        name: "bookDemo",
        label: "Book Demo",
        path: "content/book-demo",
        format: "json",
        fields: [
          {
            type: "object",
            name: "form",
            label: "Book Demo Form",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "string",
                name: "subheading",
                label: "Subheading",
                ui: { component: "textarea" },
              },
              { type: "string", name: "leftTitle", label: "Left Title" },
              {
                type: "string",
                name: "leftDescription",
                label: "Left Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "leftImage", label: "Left Image" },
              { type: "string", name: "formTitle", label: "Form Title" },
              {
                type: "string",
                name: "formSubtitle",
                label: "Form Subtitle",
                ui: { component: "textarea" },
              },
              { type: "string", name: "submitLabel", label: "Submit Label" },
              {
                type: "string",
                name: "successMessage",
                label: "Success Message",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "replyNote",
                label: "Reply Note",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "roleOptions",
                label: "Role Options",
                list: true,
              },
              {
                type: "string",
                name: "companySizeOptions",
                label: "Company Size Options",
                list: true,
              },
              {
                type: "string",
                name: "goalLabel",
                label: "Goal Label",
              },
            ],
          },
          {
            type: "object",
            name: "learn",
            label: "Learn Section",
            fields: [
              { type: "string", name: "badge", label: "Badge" },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "headingEmphasis",
                label: "Heading Emphasis",
              },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "gradientHeading",
                label: "Gradient Heading",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "gradientHeading",
                label: "Gradient Heading",
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Pointers",
                list: true,
                fields: [
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "faqs",
            label: "FAQs",
            list: true,
            fields: [
              { type: "string", name: "question", label: "Question" },
              {
                type: "string",
                name: "answer",
                label: "Answer",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },
{
        name: "aiDashboard",
        label: "AI Dashboard Page",
        path: "content/ai-dashboard",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "accessControl",
        label: "Access Control Page",
        path: "content/accesscontrol",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "aiConversationHub",
        label: "AI ConversationHub Page",
        path: "content/ai-conversationhub",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "aiLeadershipLayer",
        label: "AI Leadership Layer Page",
        path: "content/ai-leadership-layer",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "aiWorkengine",
        label: "AI WorkEngine Page",
        path: "content/ai-workengine",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "knowledgehub",
        label: "KnowledgeHub Page",
        path: "content/knowledgehub",
        format: "json",
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "pillText", label: "Pill Text" },
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaText", label: "CTA Text" },
              { type: "string", name: "ctaRoute", label: "CTA Route" },
              { type: "string", name: "rightImage", label: "Right Image" },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Feature Cards",
            fields: [
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "string", name: "route", label: "Route" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "process",
            label: "Process Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "steps",
                label: "Steps",
                list: true,
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "icon", label: "Icon" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "useCases",
            label: "Use Cases",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "people",
                label: "People",
                list: true,
                fields: [
                  { type: "string", name: "image", label: "Image" },
                  { type: "string", name: "name", label: "Name" },
                  { type: "string", name: "position", label: "Position" },
                  {
                    type: "string",
                    name: "desc",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "dashboard",
            label: "Dashboard Section",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              { type: "string", name: "gradientHeading", label: "Gradient Heading" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "statPointers",
                label: "Stat Cards",
                list: true,
                fields: [
                  { type: "number", name: "delay", label: "Delay", required: true },
                  { type: "string", name: "text", label: "Text" },
                  { type: "number", name: "value", label: "Value" },
                  { type: "string", name: "suffix", label: "Suffix" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "aiDashboardSubmodules",
        label: "AI Dashboard Submodules",
        path: "content/ai-dashboard/submodules",
        format: "json",
        fields: submoduleFields,
      },
      {
        name: "accessControlSubmodules",
        label: "Access Control Submodules",
        path: "content/accesscontrol/submodules",
        format: "json",
        fields: submoduleFields,
      },
      {
        name: "aiConversationHubSubmodules",
        label: "AI Conversation Hub Submodules",
        path: "content/ai-conversationhub/submodules",
        format: "json",
        fields: submoduleFields,
      },
      {
        name: "aiWorkengineSubmodules",
        label: "AI Workengine Submodules",
        path: "content/ai-workengine/submodules",
        format: "json",
        fields: submoduleFields,
      },
      {
        name: "aiLeadershipLayerSubmodules",
        label: "AI Leadership Layer Submodules",
        path: "content/ai-leadership-layer/submodules",
        format: "json",
        fields: submoduleFields,
      },
      {
        name: "knowledgehubSubmodules",
        label: "Knowledge Hub Submodules",
        path: "content/knowledgehub/submodules",
        format: "json",
        fields: submoduleFields,
      },
      ],
  },
});
