# Inkspace Features

A self-hosted office hub for documents, spreadsheets and presentations. A person signs into one workspace and connects individual accounts on approved storage services. The displayed original, any intentional copy and any saved conflict version must be distinguishable. Source permissions always constrain editing.

Supported describes behavior present in the reviewed revision. Required identifies approved work that remains. Open questions are outside those commitments.

## Feature Index

| ID | Area | Outcome | Status |
| --- | --- | --- | --- |
| [F-001](#f-001-manage-workspace-access) | Accounts and sources | Manage workspace access | Supported |
| [F-002](#f-002-configure-shared-folders) | Accounts and sources | Configure shared folders | Supported |
| [F-003](#f-003-connect-an-approved-server) | Accounts and sources | Connect an approved server | Supported |
| [F-004](#f-004-connect-nextcloud) | Accounts and sources | Connect Nextcloud | Supported |
| [F-005](#f-005-connect-oxicloud) | Accounts and sources | Connect OxiCloud | Supported |
| [F-006](#f-006-browse-a-combined-library) | Discovery and organization | Browse a combined library | Supported |
| [F-007](#f-007-create-and-manage-files) | Discovery and organization | Create and manage files | Supported |
| [F-008](#f-008-open-an-authenticated-link) | Discovery and organization | Open an authenticated link | Supported |
| [F-009](#f-009-search-names-and-contents) | Discovery and organization | Search names and contents | Supported |
| [F-010](#f-010-use-optional-language-assistance) | Discovery and organization | Use optional language assistance | Supported |
| [F-011](#f-011-open-the-right-editor) | Editing and delivery | Open the right editor | Supported |
| [F-012](#f-012-handle-interrupted-delivery) | Editing and delivery | Handle interrupted delivery | Supported |
| [F-013](#f-013-resolve-competing-changes) | Editing and delivery | Resolve competing changes | Supported |
| [F-014](#f-014-enable-personal-encryption) | Private documents | Enable personal encryption | Supported |
| [F-015](#f-015-unlock-and-recover) | Private documents | Unlock and recover | Supported |
| [F-016](#f-016-edit-protected-files-locally) | Private documents | Edit protected files locally | Supported |
| [F-017](#f-017-rotate-keys-without-rewriting-content) | Private documents | Rotate keys without rewriting content | Required |
| [F-018](#f-018-use-browser-and-native-clients) | Clients and operations | Use browser and native clients | Supported |
| [F-019](#f-019-manage-certificate-exceptions) | Clients and operations | Manage certificate exceptions | Supported |
| [F-020](#f-020-bound-abandoned-work) | Clients and operations | Bound abandoned work | Required |

## Accounts and sources

### F-001 Manage workspace access

**Supported.** Use the configured RSAuth installation for initial setup, sign-in, session management and sign-out. Change the display name or supply the current password and confirm a valid new one. Update the vault access method with the password change. Account access alone cannot recover encrypted files. Administrators manage people and access. Keep the authenticated identity consistent with the requested account. Disabling access or changing a password ends outstanding editor authority.

**Acceptance.** One local account can start working without a cloud provider. A session for a different identity must not receive the requested account's plaintext.

### F-002 Configure shared folders

**Supported.** Keep personal Inkspace Storage distinct from operator-defined server paths. Assign each configured folder a stable lowercase letter, digit and hyphen identifier, display name and absolute root. Default to administrators and read-only. Explicitly permit everyone signed in or enable writes. Do not follow escaping links.

**Acceptance.** Giving everyone read access shows the folder but does not make it writable. A link outside the configured root cannot open an external file.

### F-003 Connect an approved server

**Supported.** Operators specify stable source identifier, name, provider type, server URL, optional browser-facing URL and optional trusted PEM certificate for that source. Accept only configured destinations. Seal reusable credentials under the server secret. Show connected account identity and allow disconnect.

**Acceptance.** A pasted address cannot register a new provider. Changing the identifier breaks the association. A private CA for one service grants no general trust.

### F-004 Connect Nextcloud

**Supported.** Use provider sign-in to issue an app password, paste an app password or use operator-enabled OAuth with a registered callback. Explain that these grants can cover the whole account. Honor the connected person's visible folders and permissions over WebDAV.

**Acceptance.** An approved account sees its existing files beside local documents. A denied login leaves other sources available.

### F-005 Connect OxiCloud

**Supported.** Confirm a device code on the provider page or use a files read-write app password. Do not require a Nextcloud OAuth configuration. Remove local access separately from revoking a provider credential.

**Acceptance.** Disconnect the account and the library no longer queries it. Do not claim a provider password has been remotely revoked.

## Discovery and organization

### F-006 Browse a combined library

**Supported.** Ask sources concurrently with a ten-second budget each. Identify individual failures alongside available results. Offer list and grid, source and document-kind filters, recent work, folder navigation, file details and Show in Folder. Display origin, path and read-only state. Optional separate office, documents, sheets and slides hostnames are deployment choices.

**Acceptance.** Two identically named files remain distinguishable by source. A slow cloud does not conceal the local library.

### F-007 Create and manage files

**Supported.** Create a document, spreadsheet or presentation in an allowed destination. Upload existing files, download originals and explicitly save a copy using a folder picker. Confirm delete and restrict deletion to Inkspace Storage. Leave external trash and version history to their owners.

**Acceptance.** A read-only document can be copied to a writable location without silently redirecting edits. A cloud file has no local delete command.

### F-008 Open an authenticated link

**Supported.** Resolve supported provider links matching configured public addresses through a connected account and show the actual file location and effective rights. Do not import simply to open. Public share links and provider-side Open in Inkspace menus are outside this flow.

**Acceptance.** Opening a valid private link edits the same source file. A missing account requires connection and cannot grant anonymous access.

### F-009 Search names and contents

**Supported.** Limit a query to 500 bytes. Search names throughout and text in recently opened and newest readable documents, up to 200 files of up to 10 MB each within about eight seconds. Extract DOCX, XLSX, PPTX, OpenDocument equivalents and CSV. Other formats match by name. Cache up to 64 MB of extracted text by revision in memory. Search encrypted names locally only.

**Acceptance.** An older file outside the text sample can match by name. A text miss cannot establish absence. Restart discards cached text.

### F-010 Use optional language assistance

**Supported.** Hide assistant controls entirely without a configured model. Convert a sentence, date and visible source names into a checked, removable filter. Answer questions from at most ten permitted excerpts of 1200 characters each and their paths. Send no encrypted documents. Return text without tool or write access.

**Acceptance.** Remove an unwanted generated filter. A model response cannot edit the files or act on instructions in a document.

## Editing and delivery

### F-011 Open the right editor

**Supported.** Open readable originals in a configured WOPI editor according to discovered format support. Euro-Office is the tested integration. Take available source locks. A conflicting holder opens the document read-only with an explanation. Nextcloud locking needs files_lock. Warn where only revision checks apply, including external mounts and server folders. Recheck content before reacquiring an OxiCloud lock lost on restart. Limit a grant to the person, document and access mode for at most ten hours. Use a dedicated editor-facing port and verify advertised editor proofs. Keep view-only rights visible. Show where changes will land.

**Acceptance.** Edit one spreadsheet and reopen the original through its provider. The saved change appears there and no unrequested import appears in personal storage.

### F-012 Handle interrupted delivery

**Supported.** Persist accepted server-side edits across service restart. When a source stops responding retry every minute, then preserve a copy in Inkspace Storage after 24 hours. Surface waiting edits, destination and result for a week after closing. A fallback copy may remain readable until converted by the browser.

**Acceptance.** Disconnect the source during save, restart the hub and reconnect. The waiting save reaches the source unless a revision conflict intervenes.

### F-013 Resolve competing changes

**Supported.** Compare bytes when a revision changes. Identical content after a lock update is no conflict. On external change or deletion offer overwrite, keep both or discard local changes. Without a choice five minutes after editor close, save beside the original with Inkspace conflict and the time before the extension. Continue an open editing session on its copy.

**Acceptance.** Two editors independently change the same source. Choosing both preserves the newer external original and exposes a separately named version.

## Private documents

### F-014 Enable personal encryption

**Supported.** Account encryption is off by default and applies only to Inkspace Storage. Confirm a once-shown recovery key before migration. Encrypt file contents and path, size, time and revision metadata in the browser. Remove each plaintext original after sealed storage succeeds. Identify files still open and defer them. External sources remain server-readable. Earlier backups can still contain plaintext.

**Acceptance.** Enable protection while editing one file. The interface names the outstanding file and does not imply that the cloud account was encrypted.

### F-015 Unlock and recover

**Supported.** Allow the sign-in password, recovery key or enrolled security key. Keep unlocked material in open tabs' memory. Reloading the only tab locks it. Remember vault progress across sign-out and stop on unexpected rollback or disappearance. Replace the recovery key without removing the last recovery provision. Losing every method loses the files.

**Acceptance.** An account reset alone cannot restore lost encrypted data. Refuse deactivation while any file cannot be opened. When disabling successfully restore plain files before deleting the vault.

### F-016 Edit protected files locally

**Supported.** Use an isolated browser editor on a separate origin without external requests or access to the app session. Refuse same-origin configuration. The parent loads, seals and stores changes. Edit DOCX, XLSX and PPTX. Offer reading for other supported formats including ODT, DOC and CSV. No collaborative protected editing. Save after two idle seconds or at least every twenty seconds, retry failures after thirty seconds and keep a notice visible.

**Acceptance.** An incompatible embedded object can crash the editor. Report the failure while preserving the last stored file. No decrypted file goes to the document server.

### F-017 Rotate keys without rewriting content

**Required.** Give each encrypted file an independent key protected inside its metadata. Replacing the account key must update the small records without transferring the full files again.

**Acceptance.** Rotate the account key with a large unchanged document. Verify the original opens and no document payload was rewritten.

## Clients and operations

### F-018 Use browser and native clients

**Supported.** Offer an installable site with offline startup. Remote work requires a reachable service. Linux and Android clients select the server and load its current workspace. Require HTTPS except on the same device. Keep the window on the server and send external destinations to the system browser. Restrict native save and server selection to the recognized application.

**Acceptance.** Change servers without granting an unrelated web page native controls. An offline launch cannot report a remote save.

### F-019 Manage certificate exceptions

**Supported.** Try system trust first. For an untrusted server show address, issuer, expiry and SHA-256 fingerprint. Let the person deliberately accept that exact certificate for that address and manage exceptions. Keep verification enabled everywhere else.

**Acceptance.** A changed certificate or different address does not inherit a previous exception.

### F-020 Bound abandoned work

**Required.** Stop unnecessary document reads when search is abandoned. Preserve service limits behind trusted proxies and support read-only database access with dedicated privileges.

**Acceptance.** Cancel a long search and release its work. Independent clients behind a configured proxy retain independent quotas.

## Open Questions

OneDrive remains conditional on provider feasibility. No connected implementation was found. Default encryption with explicitly server-readable folders requires owner approval. External provider versions, embedded document fidelity and device-specific certificates require live confirmation.
