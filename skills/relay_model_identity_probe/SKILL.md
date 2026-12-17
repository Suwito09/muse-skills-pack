# Verify a relay model identity with fingerprint probes

## Set the limits before testing

- Send dummy or public content only through an unverified relay and never send private code, secrets or personal data.

- Say at the start that a returned model name and a model self report prove nothing because the relay operator controls both.

- Quote the estimated quota cost of each probe tier before running it and get an explicit go ahead for any expensive test.

- Never top up an unverified relay to run a probe.

## Run cheap fingerprints first

- Send the same crafted probe to the claimed model and to a comparison model and compare the token counts.

- Treat identical token counts within one model family as inconclusive and say so plainly.

- Compare latency to the first token across repeated runs for each model name.

- Read a large consistent latency difference as evidence of different routes or models and not as proof of identity.

- Compare the reported input token count with the prompt you actually sent to reveal injected instructions or padding.

- Report a consistent injected amount per request when the usage attribution shows one.

- Test claimed API features such as function calling, structured output and streaming with known answer dummy prompts.

## Run a long context needle test when it matters

- Plant a random code word in the middle of dummy filler text at the target size and ask for the code plus the first and last record markers.

- Treat exact recall above the relay stated session limit or the comparison model context limit as strong evidence for a large context upstream and still not as absolute proof.

- Record the input tokens, the quota deducted and the elapsed time for the test.

## Handle third party probe sites

- Never promise to paste an API key into a third party probe form through `browser.browse`.

- Expect the browser guard to refuse credential pasting into third party forms even with explicit user permission and even for a throwaway limited key.

- Expect the guard to refuse preparatory steps for the same form when they are part of the same request.

- Offer two routes upfront instead of promising the blocked step.

- Offer a browser takeover where the user pastes the key himself.

- Offer an equivalent local probe through a registered connector so the key never goes to a third party.

- Require a throwaway key with a small quota limit and a short expiry when the user pastes into a third party form.

- Verify from the provider key list which key is in the form before the run starts and delete the throwaway key after it.

- Check the probe endpoint formats against what the relay actually accepts before interpreting a failure.

- Report an endpoint detection failure as no verdict from that probe and not as evidence that the model is fake.

## Report the verdict

- Lead the final reply with a one line verdict and its confidence level before the evidence.

- Separate what was observed, what it suggests and what remains unproven in every probe result.

- Do not rank models from a small set of capability questions and name the sample size when you report scores.

- State what the user should do differently while identity stays unproven.

## Available connectors

- [Jarvisai](~/workspace/custom-connectors/custom.jarvisai/CONNECTOR.md) for calling a registered Codex relay through its API with a stored credential so local probes never expose the key to a third party.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [BazaarLink probe](https://bazaarlink.ai/en/probe) for third party relay identity tests across many probe categories. Carry in the relay base URL and the claimed model ID through a user takeover paste of a throwaway key.

## Alternatives for better results

- Use a third party probe site only for categories a local probe cannot cover.

- Repeat the same known answer tasks on the claimed model and a comparison model when latency and token counts stay inconclusive.

- Stop after the cheap fingerprints when they already settle the practical decision and save the quota for the long context test.
