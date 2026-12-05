// TODO(client): replace with the real story
// No history, founders, location or figures yet: this copy only describes how jobs are run.
type Ink = 'teal' | 'coral' | 'orange' | 'mustard' | 'navy';

export const about = {
  description:
    'How Colorbits Australia runs a print job: one point of contact, help with your artwork, the right decoration method, and a proof before anything is printed.',
  headline: [
    { text: 'One contact.', ink: 'teal' },
    { text: 'One proof.', ink: 'coral' },
    { text: 'Then we print.', ink: 'mustard' },
  ] satisfies { text: string; ink: Ink }[],
  intro:
    'Colorbits Australia decorates apparel and merch for local businesses, sports clubs, schools, events and small clothing brands. We screen print, embroider and apply digital transfers, and we keep the process plain and simple.',
  approach: {
    heading: 'How a job runs',
    lead: 'Four things we do on every order, big or small.',
    points: [
      {
        title: 'One point of contact',
        body: 'You deal with one person from your first question to the finished order. They know your job, so you never have to explain it twice.',
        ink: 'teal',
      },
      {
        title: 'Help with your artwork',
        body: "Send the logo you have, even a low-resolution file or a rough sketch. We'll tell you what it needs to print cleanly and help you get it there.",
        ink: 'coral',
      },
      {
        title: 'The right method for the job',
        body: "Screen printing, embroidery and digital transfers each suit different designs, quantities and budgets. We'll recommend the one that fits yours and explain why.",
        ink: 'orange',
      },
      {
        title: 'A proof before anything is printed',
        body: "You see the design, colours, size and placement first. Nothing is printed until you've checked the proof and approved it.",
        ink: 'navy',
      },
    ] satisfies { title: string; body: string; ink: Ink }[],
  },
  printOn: {
    heading: 'What we print on',
    lead: "Garments we supply, or ones you bring to us. If what you need isn't listed, ask.",
    items: [
      'T-shirts',
      'Hoodies & crewnecks',
      'Polos & corporate wear',
      'Uniforms, workwear & hi-vis',
      'Caps, hats & beanies',
      'Tote bags',
      'Stubby holders',
      'Stationery',
      'Promotional products',
    ],
  },
  cta: {
    heading: 'Tell us about the job.',
    body: "The product, a rough quantity and your logo if you have it. We'll come back with a price and the best way to print it.",
    button: 'Get a free quote',
  },
};
