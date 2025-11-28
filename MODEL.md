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
| SourceType | `SourceType` | Required | Type classification for this item (see related enum) |
| Content | `string` | Required | Content value |
| Root | `string` | Required | Root value |
| RootType | `SourceType` | Required | Type classification for this item (see related enum) |
| OrganizationID | `string` | Required | UUID of the organization this item belongs to |
| Tags | `string` | Optional | Tags value |
| Files | `File` | Optional | Files field |
| EnglishTranslation | `string` | Optional | EnglishTranslation value |
| UserTranslation | `string` | Optional | UserTranslation value |
| Status | `Status` | Required | Current status of this item (see related enum) |
| Reason | `Reason` | Required | Reason field |
| Reporter | `string` | Required | Reporter value |
| DeletionAccount | `string` | Required | DeletionAccount value |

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
| Reference | `string` | Required | Reference value |
| Extension | `string` | Required | Extension value |
| Name | `string` | Optional | The name of this item |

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
