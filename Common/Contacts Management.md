# Contacts Management

How `Contacts.md` is filled in and used, the bases document listing the people working on the project and external contacts. `Steps Management.md` and `Tasks Management.md` follow it to record who confirms something, as does any session that saves a contact.

## What goes in

Work information only, such as a person's company email or a supplier's business phone number. Whatever goes into the bases stays in git history forever, even if deleted later, and anyone with access to the repository can see it. Private personal details, or a contact not everyone should see, go in `Files/` or in a shared folder with its own permissions.

## Project members

Each person working on the project has their name, email, the email they use to sign git commits, and, if helpful, their role.

When someone confirms a step criterion or completes a task, the AI looks up the session's git email in the table and records that person's name. If it is not in the table, the AI asks for their name and adds them.

## External contacts

Each external contact, such as a supplier or a client, has their name, company, relationship to the project, email, and phone number.
