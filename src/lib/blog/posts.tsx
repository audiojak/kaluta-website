import type { ReactNode } from "react";
import Link from "next/link";

// The blog: one entry per update, newest first. To add a post, add an
// entry at the top of `posts`. The slug is the address (/blog/<slug>) and
// never changes once published; `date` is the day the features landed in
// the app, as YYYY-MM-DD. The index, the post pages, the feed and the
// sitemap are all built from this list.
//
// Only say what the app does today (the spec in ../kaluta/docs/
// SPECIFICATION.md is the source), and keep the features page in step:
// a post says what changed, the features page says what there is.

export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  image?: { src: string; alt: string; width: number; height: number };
  body: ReactNode;
};

function Name({ children }: { children: ReactNode }) {
  return <span className="text-foreground">{children}</span>;
}

export const posts: Post[] = [
  {
    slug: "contacts",
    title: "Contacts: notes on the people you write to",
    date: "2026-12-01",
    summary:
      "Kaluta can now keep notes on the people you correspond with and use them when it writes to them. Also: what matters most first in Triage, Cc on workflow replies, Send and Archive, and a notice when the mail on screen may be out of date.",
    body: (
      <>
        <p>
          Until now Kaluta knew facts about you. It can now keep notes on the
          people you write to as well, and use them when it drafts mail to
          them.
        </p>
        <h2>A page for each person</h2>
        <p>
          <Name>Contacts</Name> is a new entry in the sidebar. Each
          person&apos;s page shows facts about them, the topics open between
          you, what each of you owes the other, and tags such as Customer or
          VP from a list you keep. Beside those are the replies you are
          waiting on from them, the tasks made from their mail and your latest
          conversations. You can add or change anything by hand, turn
          something you owe into a task, and find mail by tag with{" "}
          <code>tag:customer</code> in search.
        </p>
        <h2>Off until you turn it on</h2>
        <p>
          Learning about contacts reads mail you receive, so it is off until
          you say yes, for each account. Once on, your agent reads
          conversations with people you have written to, one at a time, in a
          session that has no tools at all. Every note keeps the quote it came
          from and who said it.
        </p>
        <p>
          Rules in code, which an agent can tighten but never loosen, hold the
          risky notes for you to accept or reject: money, where to send
          things, agreements and deadlines that rest on someone else&apos;s
          word, anything from mail that failed its sender check, and any tag
          that says what a person is to you. The rest appear marked New, and
          one Undo removes them. Account numbers, passwords and private
          matters such as health are never stored.
        </p>
        <p>
          <Name>Learn From All Our Mail</Name> reads your history with one
          person, and <Name>Learn From Past Mail</Name> does it for everyone
          you wrote to in a period. When Kaluta writes to someone it is given
          what you know about them and nobody else: nothing learned from one
          person&apos;s mail is offered in mail to another.{" "}
          <Name>Forget This Contact</Name> deletes everything learned about a
          person and leaves the mail.
        </p>
        <h2>Smaller changes</h2>
        <ul>
          <li>
            Triage puts what matters most first: conversations worth a look,
            then people, then automated mail by sender. The header names the
            group you are in.
          </li>
          <li>
            A reply written in a workflow can copy someone in with{" "}
            <Name>Add Cc</Name> (⇧⌘C).
          </li>
          <li>
            <Name>Send and Archive</Name> (⇧⌘Return) in the composer sends a
            reply and archives the conversation; Undo Send brings it back.
          </li>
          <li>
            On the Tasks page, <Name>New Task</Name> makes a task of your own
            that is about no email.
          </li>
          <li>
            After days closed or a long sleep, the Dashboard and every
            workflow say when mail was last checked and that what is on
            screen may already be answered, until the mailbox has caught up.
            A long catch-up now arrives in batches, newest first.
          </li>
          <li>
            Triage and Replies say why a conversation has no suggestion:
            Kaluta has not looked at it yet, or no agent is ready.
          </li>
          <li>
            What Kaluta Knows has a filter field, and each row can be edited
            or deleted where it is listed.
          </li>
          <li>
            Learning Settings chooses which agent does the background
            reading, Claude Code or Codex. Settings › Agents shows the command
            that fixes an agent that is signed out, missing or out of date,
            with a button that runs it in Terminal.
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: "dashboard-meetings-command-palette",
    title: "The Dashboard, meetings, ⌘K and search by meaning",
    date: "2026-11-19",
    summary:
      "Kaluta now opens on a Dashboard, briefs you before meetings and drafts follow-ups after them with Granola, and adds a command palette, send later, snippets, rewriting in place, search by meaning and forwarding rules.",
    image: {
      src: "/img/dashboard.jpg",
      alt: "The Dashboard: about 33 minutes of mail today, the next meeting with a brief ready, a large Triage card with nine new conversations and three worth a look, and smaller cards for Replies, Tasks, Waiting on others, Weekly reading, Agents and Teach Kaluta",
      width: 1200,
      height: 708,
    },
    body: (
      <>
        <p>
          A large update, most of it about the hours around your mail rather
          than the mail itself.
        </p>
        <h2>The Dashboard</h2>
        <p>
          Kaluta now opens on the Dashboard: how long today&apos;s mail will
          take, what is new since you last looked and how much of it needs
          you, the job to start with, and your next meeting. Under the cards,{" "}
          <Name>Tidy the Inbox</Name> offers the biggest groups of old and
          promotional mail to archive in one click, with ⌘Z to bring them
          back.
        </p>
        <h2>Meetings: a brief before, a follow-up after</h2>
        <p>
          Connect Granola in Settings › Integrations and Kaluta reads your
          meetings, read-only. For each meeting in the next day it writes a
          short brief from your own mail with the people coming: what you last
          wrote about, open threads, what you owe. Afterwards it judges
          whether the meeting deserves a follow-up email and, if so, has up to
          three drafts waiting in a new <Name>Follow-ups</Name> workflow, only
          to people who were there. Kaluta never sends one itself.
        </p>
        <p>
          An invitation in your mail now shows <Name>Accept</Name>,{" "}
          <Name>Maybe</Name> and <Name>Decline</Name>, in the reader and on
          every workflow card. Your answer goes to Google Calendar.
        </p>
        <h2>Every command on ⌘K</h2>
        <p>
          ⌘K opens a palette of every mail command, workflow, mailbox and
          label by name. Times are typed the way you say them (&ldquo;friday
          3pm&rdquo;, &ldquo;in 3 days&rdquo;). <Name>Send Later</Name> keeps
          a message as a draft until its time, <kbd>b</kbd> reminds you about
          a conversation, and <Name>Tell Me When They Reply</Name> watches one
          for an answer.
        </p>
        <h2>Writing</h2>
        <p>
          Select a passage and press ⌘J to improve it, fix its spelling, make
          it shorter or longer, or say what to change; only that passage is
          rewritten. Snippets are saved text you insert by typing / at the
          start of a line. Drafts Kaluta wrote and you have not sent are
          marked <Name>Written by Kaluta</Name>.
        </p>
        <h2>Search by meaning, on your Mac</h2>
        <p>
          A search in plain words shows its word matches first, then
          conversations near its meaning under <Name>Related</Name>.
          Apple&apos;s on-device model does the work; nothing leaves the Mac.
        </p>
        <h2>Forwarding rules</h2>
        <p>
          Forward receipts from one sender to your bookkeeping address three
          times and Kaluta proposes a rule. Accepting asks how it runs, with
          no default: forward automatically, or ask each time. Rules are
          matched by code, never by an agent, and nothing in an email can
          change one.
        </p>
        <h2>Also</h2>
        <ul>
          <li>
            A task can hold several emails: a contract and its eight
            reminders are one task.
          </li>
          <li>
            Later in Triage asks when, with Gmail&apos;s snooze times or one
            typed in words.
          </li>
          <li>
            <Name>What Kaluta Knows</Name> puts every accepted fact and
            writing-guide entry on one page.
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: "report-a-bug",
    title: "Report a bug from inside the app",
    date: "2026-11-11",
    summary:
      "Report a Bug and Suggest a Feature write an ordinary email from your own account, with a picture of the window whose text is hidden. You read all of it before it goes.",
    body: (
      <>
        <p>
          Kaluta has no telemetry, so the only way the project learns that
          something is broken is that you say so. That is now two keys away:
          the Feedback button in the toolbar, or ⌥⌘B for a bug and ⌥⇧⌘B for a
          suggestion.
        </p>
        <p>
          A report is an ordinary email from your own account, opened in the
          composer. It can carry a picture of the window with all of its text
          hidden before it is attached. You read the whole thing, change what
          you like, and nothing is sent unless you send it.
        </p>
        <p>
          On the project&apos;s side a maintainer reads every report before
          any of it is public. An approved one becomes an issue on GitHub
          without your name or address, and you get one email with its link
          and one when it is closed. The{" "}
          <Link href="/privacy#feedback">privacy policy</Link> says exactly
          what is received, published and kept.
        </p>
      </>
    ),
  },
  {
    slug: "calendar-free-times-hidden-text",
    title: "Free times from your calendar, and hidden text kept from agents",
    date: "2026-10-29",
    summary:
      "Connect Google Calendar and Kaluta offers real free times when an email asks to meet. And text an email hides from its reader is now left out of everything an agent reads.",
    body: (
      <>
        <h2>Your calendar, beside your mail</h2>
        <p>
          Connect your Google Calendar in Settings › Accounts and, when an
          email asks to meet, Kaluta offers real free times: two or three,
          within your usual hours and time zone, with at least two hours&apos;
          notice. <Name>Hold these</Name> (⇧⌘H) puts them on your calendar as
          tentative, private holds with nobody invited, and one Undo releases
          them all.
        </p>
        <p>
          The calendar is never asked for at sign-in, and Kaluta asks Google
          for as little as it can: when you are busy, never what your events
          are. Agents see free times, never event titles or attendees. Without
          a calendar, Kaluta offers your booking link if you have one, or
          asks; it never invents a time.
        </p>
        <h2>Text an email hides is kept from your agent</h2>
        <p>
          An email can hide instructions meant for an AI: white or zero-size
          text, elements styled not to show, invisible Unicode characters a
          model reads as plain words. Kaluta now finds them when mail syncs
          and leaves them out of everything agents, search and its own prompts
          read. An agent sees only a note, in Kaluta&apos;s words, that
          something was left out.
        </p>
        <p>
          You still see the email as it was sent. The reader says when an
          email hid text, with <Name>Show It</Name>. Not caught yet: text
          hidden by an email&apos;s stylesheet rules rather than on the
          element itself.
        </p>
        <h2>Answers written ahead</h2>
        <p>
          When an email expects an answer, Kaluta now writes a whole reply for
          each likely option ahead of time, in your style, so Triage, Replies
          and Tasks open on answers to pick from.
        </p>
      </>
    ),
  },
  {
    slug: "daily-workflows",
    title: "Daily workflows: your mail, one thing at a time",
    date: "2026-10-15",
    summary:
      "Seven workflows each take one daily job (Triage, Replies, Tasks, Waiting on others, Weekly reading, Agents and Teach Kaluta) and walk you through it one item at a time, with a key on every button.",
    image: {
      src: "/img/workflow-triage.jpg",
      alt: "Triage, 1 of 9: an email from Sam Rivera with Kaluta's suggestion, a quick reply of about 20 seconds, above a bar of Reply, Reply all, Forward, Make a task, Archive, Later and Skip for now",
      width: 1200,
      height: 710,
    },
    body: (
      <>
        <p>
          An inbox is a list, and a list asks you to choose what to do next
          every few seconds. Workflows take that choice away. Each one takes a
          single daily job and shows one item at a time from a set fixed when
          you start, with a key on every button and Undo instead of
          confirmation dialogs.
        </p>
        <ul>
          <li>
            <Name>Triage</Name>: every new conversation with Kaluta&apos;s
            suggestion and its reason. A quick reply when the answer takes 30
            seconds or less, a task when it takes longer, archive, or later.
          </li>
          <li>
            <Name>Replies</Name>: conversations that ask you something. Type
            or dictate what you want to say, and Kaluta writes the email from
            it for you to read first, or sends your words as they are.
          </li>
          <li>
            <Name>Tasks</Name>: today&apos;s tasks one at a time, carried-over
            ones first, with the email below.
          </li>
          <li>
            <Name>Waiting on others</Name>: mail you sent that expects an
            answer and has had none for three days, with a nudge written
            ahead.
          </li>
          <li>
            <Name>Weekly reading</Name>: what your sorting routine filed, on
            the day each label is due, as Kaluta&apos;s summaries.
          </li>
          <li>
            <Name>Agents</Name>: everything your agents are waiting on you
            for, across accounts.
          </li>
          <li>
            <Name>Teach Kaluta</Name>: what Kaluta has learned and wants you
            to approve, one proposal at a time. There is no Accept All.
          </li>
        </ul>
        <p>
          The suggestions, summaries and nudges come from your own agent,
          Claude Code or Codex, working read-only in the background. Emails
          show as they were sent. Esc goes back to your mail and comes back to
          the same place, and mail that arrives meanwhile waits for the end.
          There are no streaks or red counts, and work from an earlier day is
          carried over, never overdue.
        </p>
        <p>
          Workflows are a preview. Once Kaluta finds Claude Code or Codex on
          your Mac, the Inbox offers to turn them on.
        </p>
      </>
    ),
  },
  {
    slug: "openagc-is-now-kaluta",
    title: "OpenAGC is now Kaluta",
    date: "2026-10-09",
    summary:
      "The project has a new name, a new mark and a new home at kaluta.org. Nothing else about it changes.",
    body: (
      <>
        <p>
          The project started as OpenAGC. From today it is{" "}
          <Name>Kaluta</Name>, named after a small marsupial of the Australian
          desert, which is also the mark: a kaluta drawn in black ink.
        </p>
        <p>
          The site is now at kaluta.org and the old address redirects here.
          The code is at{" "}
          <a href="https://github.com/audiojak/kaluta">audiojak/kaluta</a>.
          The first time the renamed app opens, it moves the old app&apos;s
          data, Keychain items and settings across.
        </p>
        <p>
          The licence (MIT), the design (local-first, no backend, your own
          agents) and the people are the same.
        </p>
      </>
    ),
  },
  {
    slug: "agent-mailboxes-clean-up",
    title: "An address of its own for your agent, and Clean Up",
    date: "2026-10-08",
    summary:
      "Give an agent its own mailbox so it writes to people as itself, and clear years of mail in one go with the Clean Up window.",
    image: {
      src: "/img/cleanup.png",
      alt: "The Clean Up window on the Sender view: senders listed with message counts, one ticked with 55 messages, and its messages listed on the right under toolbar buttons for archive, trash, spam and move",
      width: 1180,
      height: 760,
    },
    body: (
      <>
        <h2>Agent mailboxes</h2>
        <p>
          An agent that signs up for a service or writes to a stranger should
          not be doing it as you. Kaluta can now give an agent an email
          address of its own: pick a service, name the agent, agree to the
          service&apos;s terms, and the mailbox is created and open in a few
          seconds. Two services are supported, both free to start: Primitive
          and AgentMail. On Primitive you can use a domain you own.
        </p>
        <p>
          Each agent mailbox is a full account, with its own writing guide,
          facts, routines and undo. You read its mail and can send as the
          agent. Per mailbox you choose whether agents send freely, with each
          message checked against the mailbox&apos;s guide and logged, or ask
          before each send as on your own accounts. Deleting mail always asks.
        </p>
        <h2>Clean Up</h2>
        <p>
          Clean Up is a window for the once-a-year tidy rather than the daily
          one. It groups a whole mailbox by sender, by people you have written
          to, by subject, mailing list, time or size. Tick the groups you are
          done with and archive, move, trash or mark as spam every message in
          them, thousands at a time, with one Undo to bring them all back. It
          acts on messages, not threads, so a person&apos;s reply in a mixed
          thread stays where it is.
        </p>
        <p>
          The Mailing Lists view can unsubscribe you, after a confirmation
          naming each list, never behind your back and never by an agent. A
          card at the foot tracks your progress towards Inbox Zero.
        </p>
      </>
    ),
  },
  {
    slug: "writing-guide",
    title: "A writing guide learned from your own sent mail",
    date: "2026-10-05",
    summary:
      "Your agent reads your sent mail and proposes how you write, with quotes as evidence. Every AI that writes for you then follows the guide, and it keeps learning from your edits.",
    body: (
      <>
        <p>
          A draft that does not sound like you costs more to fix than to
          write. So Kaluta now learns how you write, and shows its working.
        </p>
        <h2>Learned from your mail, approved by you</h2>
        <p>
          Choose how many of your recent sent messages to learn from. Your own
          agent reads them in a read-only session and proposes how you write:
          your voice, how you open and sign off, spelling, favourite phrases,
          how you treat different people. Each entry comes with quotes from
          your mail as evidence, and you accept, edit or reject every one. A
          short interview covers what mail cannot show, like confidentiality
          and what to do when unsure.
        </p>
        <p>
          Every AI that writes for you then follows the guide: writing help in
          the composer, the agent column and routines, with Claude Code or
          Codex. Rules are checked before you see a draft, and the agent asks
          rather than inventing a fact it does not have.
        </p>
        <h2>It keeps learning from your edits</h2>
        <p>
          Once a day, Kaluta compares what the AI drafted with what you
          actually sent. Where your edits show the guide is wrong or missing
          something, it proposes a rule change, with the two versions side by
          side. A pattern needs to show up in two or three messages before it
          is proposed, and every decision can be undone.
        </p>
        <h2>Facts</h2>
        <p>
          A <Name>Facts</Name> page keeps what agents may say about you: your
          name, time zone, calendar link, role, the people you mention. Each
          fact is marked use freely, ask before using, or never share.
          Passwords, card numbers and government IDs are never stored.
        </p>
      </>
    ),
  },
  {
    slug: "tasks-agents-routines",
    title: "Tasks from email, agents that action them, and routines",
    date: "2026-09-29",
    summary:
      "The first three things Kaluta does that other mail clients don't: turn email into tasks, let Claude Code or Codex work through them with your approval, and sort automated mail on a schedule.",
    image: {
      src: "/img/hero-tasks-agent.png",
      alt: "Kaluta's task list next to an email, with Claude proposing a reply that waits for the user to approve or reject it",
      width: 1800,
      height: 954,
    },
    body: (
      <>
        <p>
          Kaluta is an open-source, local-first Gmail client for macOS, built
          for the AI agents you already use. This is where it starts.
        </p>
        <h2>Turn email into tasks</h2>
        <p>
          Press <kbd>t</kbd> on an email, or <kbd>⇧T</kbd> on many, and Claude
          reads them and suggests what you need to do: a title, a category
          like Reply, Decide or Schedule, a due day, and why. You accept or
          edit each one. Tasks live on your Mac, grouped by when they are due.
          Gmail only sees a <code>Task</code> label, so your web and phone
          inboxes stay in step.
        </p>
        <h2>Let an agent action the task</h2>
        <p>
          Open a task and ask Claude or Codex to take it on: gather the
          information it needs, draft the reply, file the thread. The agent
          works through a small set of mail tools, every access is logged, and
          anything that would leave your Mac is a proposal you approve or
          reject.
        </p>
        <h2>Mail routines</h2>
        <p>
          Routines sort automated mail (alerts, newsletters, receipts,
          pitches) into labels you check daily, weekly or monthly, so your
          inbox holds only mail that needs a person. Run a routine locally
          with your own agent, or publish it as a Claude Code cloud routine
          through your own Claude login so it keeps going when your Mac is
          asleep.
        </p>
        <p>
          There is no download yet. You can{" "}
          <Link href="/#try">build it from source</Link> and explore all of
          this with a demo mailbox, without connecting an account.
        </p>
      </>
    ),
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

// "December 1, 2026". The date is a calendar day, so it is read as UTC
// and never shifts with the build machine's time zone.
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
