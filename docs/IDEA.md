# Inkspace Idea

## The Product

Inkspace provides one office workspace for documents, spreadsheets and presentations across the home lab. A person should be able to find, open and save an existing file without needing to remember which storage service holds it or accidentally creating a divergent copy.

## Users and Goals

1. An account holder must be able to open, create, search and organize authorized office files in a browser or native client.
2. A user must be able to connect an approved external storage account and understand where a document came from and where its changes will go.
3. The workspace must preserve completed editing work when a service is interrupted and make competing changes visible before replacement.
4. An operator must be able to run the hub, decide which sources and editors are available and deliberately trust a specific private certificate. A person may protect private local files through the supported vault workflow.

## Boundaries

Use a vetted document editor and respect authoritative source permissions, locks and revisions. Avoid silent imports and silent conflict replacement. The service can support local and configured WebDAV-backed sources such as Nextcloud and OxiCloud. OneDrive depends on a feasible integration decision. Optional AI may assist discovery but follows configured availability and the same authorized source scope.

See [Features](FEATURE.md) for precise behavior and [the companion document](ARCHITECTURE.md) for its context.
