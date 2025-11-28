# Comment Documentation

## Table of Contents

- [Overview](#overview)
- [comment.proto](#comment)
  - [Messages](#messages)
    - [Comment](#comment)
    - [File](#file)
- [Version Information](#version-information)
- [Support](#support)

## Overview

The Comment provides a comprehensive data structure for managing comment within the system. This model supports organizational context: links items to organizations via organizationid, status management: tracks status for administrative control, and more. 

Key features of the {model_name.lower()} model include:
- **Organizational Context**: Links items to organizations via OrganizationID
- **Status Management**: Tracks status for administrative control

## comment.proto

### Package Information

- **Package Name**: `comment`
- **Go Package Path**: `github.com/sologenic/com-fs-comment-model;comment`

### Overview

The `comment.proto` file defines the core comment model for comment management. It provides message types for representing comment data and operations. The file integrates with external utility libraries: `metadata.proto`.

### Messages

#### Comment {#comment}

The `Comment` message provides comment data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| SourceType | `SourceType` | Required | The item where the reply is on. Can be an NFT, etc, but can also be a comment |
| Content | `string` | Required | Open content format: Content is fully managed by the FE implementation and can be a rich text/html style object |
| Root | `string` | Required | The root object ID (first non comment ID in the thread) |
| RootType | `SourceType` | Required | The root comment type (first non comment type in the thread) |
| OrganizationID | `string` | Required | The organization ID of the comment |
| Tags | `string` | Optional | Open list of tags (e.g., support ticket categories, etc.) |
| Files | `File` | Optional | Files attached to the comment |
| EnglishTranslation | `string` | Optional | EnglishTranslation value |
| UserTranslation | `string` | Optional | UserTranslation value |
| Status | `Status` | Required | Current status of this item (see related enum) |
| Reason | `Reason` | Required | Reason field |
| Reporter | `string` | Required | Reporter value |
| DeletionAccount | `string` | Required | Requester of the deletion of this comment, required for ownership checks and process decoupling |

**Use Cases:**
- Creating new comment records
- Retrieving comment information
- Updating comment data
- Associating items with specific organizations
- Tracking status for administrative purposes

**Important Notes:**
- The `OrganizationID` must be a valid UUID format
- The `Status` field determines the current state of this item

#### File {#file}

The `File` message provides file data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Reference | `string` | Required | The reference to the file |
| Extension | `string` | Required | Extension value |
| Name | `string` | Optional | User defined name of the file, used as a "description" and not to reference the file |

**Use Cases:**
- Creating new file records
- Retrieving file information
- Updating file data

**Important Notes:**
- This message provides the file representation

## Version Information

This documentation corresponds to the Protocol Buffer definitions in `comment.proto`. The proto file(s) use `proto3` syntax. When referencing this documentation, ensure that the version of the proto files matches the version of the generated code and API implementations you are using.

## Support

For additional information and support:
- See `README.md` for project setup, installation, and usage instructions
- Refer to the Protocol Buffer definitions in `comment.proto` for the authoritative source of truth
- Check the imported utility libraries for details on related types:
  - `sologenic/com-fs-utils-lib/models/metadata/metadata.proto`
