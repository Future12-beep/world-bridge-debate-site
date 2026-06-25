const { createElement: h, useState } = React;

const pages = [
  ["home", "Home"],
  ["about", "About"],
  ["programs", "Programs"],
  ["topics", "Debate Topics"],
  ["research", "Research"],
  ["events", "Events"],
  ["apply", "Apply"],
  ["contact", "Contact"]
];

const topics = [
  ["Education & Opportunity", "This house believes every high school student should study debate and research.", "Compare schools with debate programs and schools without them. What changes in confidence, writing, and civic awareness?"],
  ["Technology & Society", "This house would require social media platforms to verify news shared during elections.", "Investigate the balance between free expression, misinformation, and platform responsibility."],
  ["Climate & Development", "This house believes developing countries should prioritize green jobs over fossil fuel expansion.", "Use two countries as case studies and evaluate economic opportunity, energy access, and climate risk."],
  ["Global Citizenship", "This house supports international student debate exchanges as part of secondary education.", "Research how cross-cultural debate changes empathy, public speaking, and leadership."]
];

const events = [
  ["Aug 10", "Beginner Debate Bootcamp", "Online", "Argument building, speech structure, and respectful clash."],
  ["Sep 02", "Research Lab: Evidence That Wins", "Hybrid", "Finding credible sources and turning them into strong cases."],
  ["Oct 18", "World Bridge Student Forum", "International", "Students debate one global motion and publish research reflections."]
];

function App() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "High school student",
    interest: "Debate training"
  });

  function goTo(page) {
    setActive(page);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submit(event) {
    event.preventDefault();
    alert(`Thank you, ${form.name || "student"}! This demo form recorded your interest.`);
  }

  return h("div", { className: "site-shell" },
    h(Header, { active, open, setOpen, goTo }),
    h("main", null,
      active === "home" && h(Home, { goTo }),
      active === "about" && h(About),
      active === "programs" && h(Programs, { goTo }),
      active === "topics" && h(Topics),
      active === "research" && h(Research),
      active === "events" && h(Events),
      active === "apply" && h(Apply, { form, setForm, submit }),
      active === "contact" && h(Contact)
    ),
    h("footer", { className: "footer" },
      h("div", null,
        h("strong", null, "World Bridge Debate And Research Network"),
        h("p", null, "Training students to debate clearly, research deeply, and lead across borders.")
      ),
      h("div", { className: "footer-links" },
        h("button", { onClick: () => goTo("apply") }, "Apply"),
        h("button", { onClick: () => goTo("topics") }, "Topics"),
        h("button", { onClick: () => goTo("contact") }, "Contact")
      )
    )
  );
}

function Header({ active, open, setOpen, goTo }) {
  return h("header", { className: "topbar" },
    h("button", { className: "brand", onClick: () => goTo("home"), "aria-label": "Go to homepage" },
      h("span", { className: "logo-mark" }, "WB"),
      h("span", null,
        h("strong", null, "World Bridge"),
        h("small", null, "Debate And Research Network")
      )
    ),
    h("nav", { className: open ? "nav open" : "nav", "aria-label": "Main navigation" },
      pages.map(([id, label]) => h("button", {
        key: id,
        className: active === id ? "active" : "",
        onClick: () => goTo(id)
      }, label))
    ),
    h("button", { className: "menu-toggle", onClick: () => setOpen(!open), "aria-label": "Toggle navigation" }, open ? "X" : "☰")
  );
}

function Home({ goTo }) {
  return h(React.Fragment, null,
    h("section", { className: "hero" },
      h("div", { className: "hero-copy" },
        h("p", { className: "eyebrow" }, "International student debate network"),
        h("h1", null, "World Bridge Debate And Research Network"),
        h("p", null, "A youth-focused training organization helping high school and gap year students speak with courage, debate real global issues, and turn strong arguments into thoughtful research."),
        h("div", { className: "hero-actions" },
          h("button", { className: "primary", onClick: () => goTo("apply") }, "Apply now →"),
          h("button", { className: "secondary", onClick: () => goTo("topics") }, "Explore topics")
        )
      ),
      h("div", { className: "hero-stage", "aria-label": "Students debating and researching" },
        h("div", { className: "debate-stack" },
          h("span", null, "Debate"),
          h("span", null, "Research"),
          h("span", null, "Community")
        )
      )
    ),
    h("section", { className: "stats-band" },
      h("div", null, h("strong", null, "3"), h("span", null, "learning tracks")),
      h("div", null, h("strong", null, "4+"), h("span", null, "topic areas")),
      h("div", null, h("strong", null, "100%"), h("span", null, "student-centered")),
      h("div", null, h("strong", null, "Intl."), h("span", null, "network vision"))
    ),
    h("section", { className: "split-section" },
      h("div", null,
        h("p", { className: "section-kicker" }, "How it works"),
        h("h2", null, "Students debate first, then research what matters.")
      ),
      h("div", { className: "process-grid" },
        h(Step, { mark: "01", title: "Discover a Topic", text: "Students receive a timely motion connected to education, technology, society, climate, or global citizenship." }),
        h(Step, { mark: "02", title: "Debate With Structure", text: "They learn how to build arguments, respond to opposition, ask questions, and speak with confidence." }),
        h(Step, { mark: "03", title: "Research the Issue", text: "After the debate, students investigate evidence, write findings, and reflect on how their position changed." })
      )
    )
  );
}

function About() {
  return h(Page, { title: "About World Bridge", kicker: "Our mission" },
    h("section", { className: "content-grid" },
      h("div", { className: "text-panel" },
        h("h2", null, "Building bridges between voice, evidence, and leadership."),
        h("p", null, "World Bridge Debate And Research Network trains students who want to understand the world, speak clearly about it, and contribute ideas with respect."),
        h("p", null, "The organization combines debate practice with guided research so students do more than win arguments: they learn how to ask better questions, evaluate sources, and communicate solutions.")
      ),
      h("div", { className: "value-list" },
        h(Value, { title: "Confidence", text: "Practice speaking in front of peers with clear structure." }),
        h(Value, { title: "Critical thinking", text: "Test ideas, compare evidence, and revise opinions." }),
        h(Value, { title: "Global mindset", text: "Explore topics that connect students across borders." })
      )
    )
  );
}

function Programs({ goTo }) {
  return h(Page, { title: "Programs", kicker: "Training paths" },
    h("section", { className: "cards three" },
      h(Program, { title: "Debate Foundations", text: "For beginners learning motions, cases, rebuttals, questions, and speech delivery." }),
      h(Program, { title: "Research Studio", text: "Students learn credible sourcing, note-taking, evidence comparison, and research presentation." }),
      h(Program, { title: "Student Forum", text: "International debate events where students debate, collaborate, and publish short research reflections." })
    ),
    h("div", { className: "cta-strip" },
      h("h2", null, "Ready to train with World Bridge?"),
      h("button", { className: "primary", onClick: () => goTo("apply") }, "Start application →")
    )
  );
}

function Topics() {
  return h(Page, { title: "Debate Topics", kicker: "Motions and research prompts" },
    h("section", { className: "topic-list" },
      topics.map(([theme, motion, prompt]) => h("article", { className: "topic-card", key: motion },
        h("span", null, theme),
        h("h2", null, motion),
        h("p", null, prompt)
      ))
    )
  );
}

function Research() {
  return h(Page, { title: "Research Hub", kicker: "After the debate" },
    h("section", { className: "research-layout" },
      h("div", { className: "text-panel" },
        h("h2", null, "Turn debate energy into evidence-based thinking."),
        h("p", null, "Every debate should lead to a deeper investigation. Students choose a claim from the debate, research it, and prepare a short written or spoken reflection."),
        h("div", { className: "checklist" },
          ["Identify the strongest claim from your debate.", "Find at least three credible sources.", "Compare evidence from different perspectives.", "Present your conclusion and what changed your thinking."].map((item) => h("p", { key: item }, `✓ ${item}`))
        )
      ),
      h("div", { className: "research-card" },
        h("h3", null, "Student research format"),
        h("p", null, "Question, background, evidence, counterargument, conclusion, reflection.")
      )
    )
  );
}

function Events() {
  return h(Page, { title: "Events", kicker: "Upcoming learning moments" },
    h("section", { className: "event-list" },
      events.map(([date, title, type, detail]) => h("article", { className: "event-row", key: title },
        h("div", { className: "date-box" }, date),
        h("div", null, h("span", null, type), h("h2", null, title), h("p", null, detail))
      ))
    )
  );
}

function Apply({ form, setForm, submit }) {
  const update = (field, value) => setForm({ ...form, [field]: value });
  return h(Page, { title: "Apply or Register", kicker: "Student sign-up" },
    h("section", { className: "form-section" },
      h("div", null,
        h("h2", null, "Join the next World Bridge training cohort."),
        h("p", null, "This demo form shows how students can register interest. Later, it can connect to email, Google Forms, Airtable, or a full database.")
      ),
      h("form", { className: "apply-form", onSubmit: submit },
        h(Field, { label: "Full name", value: form.name, onChange: (value) => update("name", value), placeholder: "Student name" }),
        h(Field, { label: "Email", type: "email", value: form.email, onChange: (value) => update("email", value), placeholder: "student@email.com" }),
        h(SelectField, { label: "Student status", value: form.status, onChange: (value) => update("status", value), options: ["High school student", "Gap year student", "School club representative"] }),
        h(SelectField, { label: "Main interest", value: form.interest, onChange: (value) => update("interest", value), options: ["Debate training", "Research training", "Debate events", "International student forum"] }),
        h("button", { className: "primary", type: "submit" }, "Submit interest")
      )
    )
  );
}

function Contact() {
  return h(Page, { title: "Contact", kicker: "Connect with us" },
    h("section", { className: "contact-grid" },
      h("article", { className: "contact-card" }, h("h2", null, "Email"), h("p", null, "hello@worldbridgedebate.org")),
      h("article", { className: "contact-card" }, h("h2", null, "Reach"), h("p", null, "International student network")),
      h("article", { className: "contact-card" }, h("h2", null, "Programs"), h("p", null, "Online, hybrid, and partner-school training."))
    )
  );
}

function Page({ title, kicker, children }) {
  return h(React.Fragment, null,
    h("section", { className: "page-hero" },
      h("p", { className: "section-kicker" }, kicker),
      h("h1", null, title)
    ),
    children
  );
}

function Step({ mark, title, text }) {
  return h("article", { className: "step" }, h("span", null, mark), h("h3", null, title), h("p", null, text));
}

function Value({ title, text }) {
  return h("article", { className: "value-item" }, h("span", null, "●"), h("div", null, h("h3", null, title), h("p", null, text)));
}

function Program({ title, text }) {
  return h("article", { className: "program-card" }, h("span", null, "✦"), h("h2", null, title), h("p", null, text));
}

function Field({ label, type = "text", value, onChange, placeholder }) {
  return h("label", null, label, h("input", { type, value, placeholder, onChange: (event) => onChange(event.target.value) }));
}

function SelectField({ label, value, onChange, options }) {
  return h("label", null, label, h("select", { value, onChange: (event) => onChange(event.target.value) }, options.map((option) => h("option", { key: option }, option))));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
