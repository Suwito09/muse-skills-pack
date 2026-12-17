# Laravel App Delivery Check

## Audit roles and CRUD before delivery

- List every role in the app and every resource each role can create, read, update and delete.

- Test each role from a real login and record what it can and cannot do.

- Block a delete when related bookings, sales or orders still exist and offer deactivation instead.

- Reject an action from the wrong role on the server and not only in the interface.

- Check that an admin can manage users only when that feature exists and say so plainly when it does not.

- Run the app tests after each fix and report the count that passed before you call the work done.

## Label the preview honestly

- Say at the start whether the preview is a static copy or a working app with real login and saved data.

- List the features that are missing from a static preview, such as login, roles and saved data.

- State that the local app runs only at http://127.0.0.1:8000 and that a phone cannot reach it without hosting or a working tunnel.

- Name the two choices when the user wants to try the real app, which are a working preview inside Muse and real hosting.

- Never claim a preview has a feature you have not tested in that preview.

- Correct a wrong claim as soon as you find it and name the feature that was overstated.

## Verify the GitHub push from the remote side

- Read the file list on GitHub after every push and compare it with the local list.

- Treat a local ignore file as a claim and not as proof that a file stayed out of the push.

- Look for local instruction files, environment files and database files in the remote list and remove any that leaked.

- Check that project links point to their own repositories and not to a profile list.

- Read secrets only from the environment at run time and never write a key into a file or into code.

- Report the remote check you ran and the result before you say a push is clean.

## Verify the environment and deploy target before you promise

- Check the PHP version at the start of each work session with `php8.4 -v` and use `php8.4` for every PHP command.

- Keep every install, script and helper inside `~/workspace` because installs outside it do not survive a VM replacement.

- After a VM replacement, reinstall the missing tooling and run the app tests again before you report progress.

- Before you promise a deploy, open the target server in its console and confirm it is Running, then confirm the SSH port answers.

- If the SSH port stays silent while ports 80 and 443 answer, check the console for node status and incident notices before you retry SSH again.

- Confirm the web port and the domain reach the server before you promise a public URL, and say plainly when a port or domain cannot serve HTTPS.

- Move large files with a push or an upload instead of pasting them line by line into a terminal.

- Say plainly when a live behaviour is still unproven, such as an inbound webhook that only a public server can receive.

## Available connectors

- [GitHub](/opt/hatch/connectors/github/CONNECTOR.md) for reading the remote file list and checking repositories after a push.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [GitHub](https://github.com/) for checking a repository file list in the browser when the connector cannot list it. Carry the repository name and the branch name into the browser task and verify each file in the remote list against the local list.

## Alternatives for better results

- Ask the user to audit the role matrix with you when a role has new powers, because a second pair of eyes catches a missing guard sooner.

- Build a working preview inside Muse when the user needs real login and saved data, instead of stretching a static preview to look complete.

- Keep a short delivery checklist in the project readme so the next app starts from the checks that caught the last gaps.
