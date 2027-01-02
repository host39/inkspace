# Inkspace Architecture

## Workspace and Sources

The Rust API exposes one file and search model over operator-selected server folders, personal Inkspace Storage and authenticated cloud adapters. Each adapter supplies listing, read, effective permissions, revision and conditional write semantics. Keep external data at its source until the user expressly saves a copy or delivery recovery requires a local result. Configure cloud endpoints and trusted certificates in the service. User grants are scoped to those endpoints. PostgreSQL retains accounts, connected identities and workflow metadata, while the filesystem persists workspace payloads and staged writes.

## Editing and Recovery

Open readable remote documents in the configured WOPI editor according to format discovery. Scope each grant to one document, person, mode and validity period. Take source locks when supported, report locked and read-only outcomes and fall back to explicit revision checking where supported. Stage accepted changes durably first. Conditional writes preserve newer source work. Retry unavailable sources and retain choices for conflicts. Show the final source or fallback location and retain disk-backed pending saves across restart.

Personal vault files use protected metadata and ciphertext. The browser unlocks with the available RSAuth methods and gives plaintext only to an isolated local editing frame. Browser-side save reseals content before writing. A server document grant must never expose encrypted file contents. Local search can match encrypted file names after unlock without sending them to any model. The optional assistant uses bounded excerpts from readable, authorized sources. Native shells constrain navigation, require TLS except loopback and support deliberate certificate trust per host.

## Verification

Test read-only folders, provider authentication, offline startup, locked revisions, invalid certificates, conflicting edits, restart with pending writes and a source reconnect. For private files test unlock, vault migration, isolated editing, recovery and restoration of the stored bytes. Keep durable saves and metadata together in the operator's backup.

See [Features](FEATURE.md) for precise behavior and [the companion document](IDEA.md) for its context.
