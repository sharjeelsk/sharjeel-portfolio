---
title: Giving coding agents lasting context with skills
description: A coding agent starts every task without knowing how your codebase works. Skills let you write that knowledge down once and load it only when it is needed.
date: 2027-01-01
topics: [AI agents, Developer tooling]
draft: true
---

Ask a coding agent to add an endpoint to a large codebase and it will usually write something that runs. Whether it fits is another matter. It may decode the auth token by hand when a shared helper exists, or skip the middleware every other service uses.

The model isn't the problem. Nobody told it how your team does things.

> **Sharjeel, add here:** a real example of generated code that ran but didn't fit, without naming the client.

## What a skill is

In Codex, a skill is a folder with a `SKILL.md` file inside. The file has a name, a description and the instructions. Skills for a repository live in `.agents/skills`:

```text
.agents/skills/
  add-service-endpoint/
    SKILL.md
    references/
      token-handling.md
```

The agent doesn't read every skill up front. It starts with a short list of what is available, then opens the full file once it picks one. That keeps the context free for the task itself. The [Codex documentation](https://learn.chatgpt.com/docs/build-skills) covers the details.

## What to write down

Write down what a new engineer would ask in their first week:

- **Auth and tokens.** Which helper reads the token, and what it returns.
- **Middleware.** What every service must register, and in what order.
- **Conventions.** Where routes, schemas and business logic live, and how errors are returned.

Leave out anything the agent can learn by reading one file. Repeating the code only gives you two places to keep in step.

## A small example

```markdown
---
name: add-service-endpoint
description: Use when adding or changing an HTTP endpoint in a FastAPI service.
---

1. Put the route in `api/routes/` and the logic in `services/`.
2. Get the user from the `current_user` dependency. Never decode the token in a route.
3. Raise the shared error types, so the middleware can format the response.
4. Add a test that covers a request without permission.
```

Each step says what to do. The second one also closes off the mistake the agent is most likely to make.

Give the skill a name that describes the task. Depending on the version and settings, Codex may choose from names alone, without seeing the descriptions.

## Keep each skill to one job

One large "how we work" skill loads everything for every task. Smaller skills, each tied to a job, are easier to trigger correctly and easier to fix when they are wrong.

Test them both ways. Try a few prompts that should trigger the skill, and a few similar ones that shouldn't.

## What changed for us

On my current programme, almost all Codex-written code now runs through skills like these. Data engineers ship backend features without first having to learn token decoding or middleware wiring.

> **Sharjeel, add here:** what surprised you, and what you would do differently.

## Where to start

Look at the last few review comments you left on generated code. If you have made the same one twice, turn it into your first skill.
