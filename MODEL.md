# Comment Documentation

## Table of Contents

- [Overview](#overview)
- [comment.proto](#comment)
  - [Messages](#messages)
    - [Comment](#comment)
    - [File](#file)
    - [Comments](#comments)
    - [CommentResult](#commentresult)
    - [CommentID](#commentid)
    - [Count](#count)
    - [Counts](#counts)
    - [BaseRequest](#baserequest)
    - [CommentRequest](#commentrequest)
    - [AdminRequest](#adminrequest)
  - [Enums](#enums)
    - [Order](#order)
    - [Status](#status)
    - [Reason](#reason)
    - [SourceType](#sourcetype)
- [Version Information](#version-information)
- [Support](#support)

## Overview

The Comment provides a comprehensive data structure for managing comment within the system. This model supports identification: provides unique identifiers for comment, metadata and audit: includes metadata and audit trails for tracking changes, organizational context: links items to organizations via organizationid, and more. 

Key features of the comment model include:
- **Identification**: Provides unique identifiers for comment
- **Metadata and Audit**: Includes metadata and audit trails for tracking changes
- **Organizational Context**: Links items to organizations via OrganizationID
- **Status Management**: Tracks status for administrative control
- **Pagination Support**: Provides offset-based pagination for collections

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
| CommentID | `string` | Required | Unique identifier for the comment |
| AccountID | `string` | Required | Unique identifier for the account |
| MetaData | `metadata.MetaData` | Optional | Metadata information including network and version details |
| Source | `string` | Required | The ID where the reply is on. Can be an NFT, etc, but can also be a comment thus making a tree of comments possible |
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
- The `CommentID` field must match a valid identifier format
- The `AccountID` field must match a valid identifier format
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

#### Comments {#comments}

The `Comments` message represents a collection of comment with pagination support for handling large result sets.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| CommentResult | `CommentResult` | Optional | CommentResult field |

**Use Cases:**
- Returning paginated lists of comment from queries or searches
- Implementing pagination in comment listing APIs
- Handling large comments efficiently

**Important Notes:**
- This message provides the comments representation

#### CommentResult {#commentresult}

The `CommentResult` message provides commentresult data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Comments | `Comment` | Optional | Comments field |
| Offset | `int32` | Optional | The ID of the next offset if there are more comments for the given select filter |

**Use Cases:**
- Creating new commentresult records
- Retrieving commentresult information
- Updating commentresult data
- Providing continuation tokens for subsequent page requests

**Important Notes:**
- If `Offset` is not set (or is 0), it indicates that all available items have been returned
- Clients should use the `Offset` value in subsequent requests to retrieve the next page of results

#### CommentID {#commentid}

The `CommentID` message provides commentid data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| CommentID | `string` | Required | Unique identifier for the comment |
| Network | `metadata.Network` | Optional | Metadata information including network and version details |
| Offset | `int64` | Optional | Offset field |

**Use Cases:**
- Creating new commentid records
- Retrieving commentid information
- Updating commentid data
- Providing continuation tokens for subsequent page requests

**Important Notes:**
- The `CommentID` field must match a valid identifier format
- If `Offset` is not set (or is 0), it indicates that all available items have been returned
- Clients should use the `Offset` value in subsequent requests to retrieve the next page of results

#### Count {#count}

The `Count` message provides count data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Count | `int64` | Required | Count field |
| CommentID | `string` | Required | Unique identifier for the comment |

**Use Cases:**
- Creating new count records
- Retrieving count information
- Updating count data

**Important Notes:**
- The `CommentID` field must match a valid identifier format

#### Counts {#counts}

The `Counts` message represents a collection of count with pagination support for handling large result sets.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Counts | `Count` | Optional | Counts field |

**Use Cases:**
- Returning paginated lists of count from queries or searches
- Implementing pagination in count listing APIs
- Handling large counts efficiently

**Important Notes:**
- This message provides the counts representation

#### BaseRequest {#baserequest}

The `BaseRequest` message provides baserequest data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Network | `metadata.Network` | Optional | Metadata information including network and version details |
| SourceType | `SourceType` | Optional | Type classification for this item (see related enum) |
| Source | `string` | Optional | Source value |
| AccountID | `string` | Optional | Unique identifier for the account |
| CommentID | `string` | Optional | Unique identifier for the comment |
| OrganizationID | `string` | Optional | UUID of the organization this item belongs to |
| SensitiveSourceTypes | `SourceType` | Optional | Source types to be excluded from query results due to user permission restrictions |

**Use Cases:**
- Creating new baserequest records
- Retrieving baserequest information
- Updating baserequest data
- Associating items with specific organizations

**Important Notes:**
- The `AccountID` field must match a valid identifier format
- The `CommentID` field must match a valid identifier format
- The `OrganizationID` must be a valid UUID format

#### CommentRequest {#commentrequest}

The `CommentRequest` message provides commentrequest data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| BaseRequest | `BaseRequest` | Required | BaseRequest field |
| AdminRequest | `AdminRequest` | Optional | AdminRequest field |
| Offset | `int32` | Optional | Pagination ID of the next comment as returned in the previous request |
| Order | `Order` | Optional | The orderby instruction |

**Use Cases:**
- Creating new commentrequest records
- Retrieving commentrequest information
- Updating commentrequest data
- Providing continuation tokens for subsequent page requests

**Important Notes:**
- If `Offset` is not set (or is 0), it indicates that all available items have been returned
- Clients should use the `Offset` value in subsequent requests to retrieve the next page of results

#### AdminRequest {#adminrequest}

The `AdminRequest` message provides adminrequest data and operations.

**Field Table:**

| Field Name | Type | Required/Optional | Description |
|------------|------|-------------------|-------------|
| Status | `Status` | Optional | The status filter |
| Reporter | `string` | Optional | Reporter value |

**Use Cases:**
- Creating new adminrequest records
- Retrieving adminrequest information
- Updating adminrequest data
- Tracking status for administrative purposes

**Important Notes:**
- The `Status` field determines the current state of this item

### Enums

#### Order {#order}

The `Order` enum defines the possible states or types for comment, allowing for classification and state management.

**Value Table:**

| Value Name | Number | Description |
|------------|--------|-------------|
| NOT_USED | 0 | Default/unused value (protobuf convention) |
| DATE_DESC | 1 | Date Desc state or type |
| POPULARITY_DESC | 2 | Popularity Desc state or type |

**Use Cases:**
- Setting order for items
- Filtering items by order in queries
- Enforcing business logic based on order

**Important Notes:**
- Values with `NOT_USED` prefix or number 0 follow protobuf conventions for default enum values and should not be actively used
- Only valid order values should be used in production code
- Order changes should be tracked in audit trails for compliance purposes

#### Status {#status}

The `Status` enum defines the possible states or types for comment, allowing for classification and state management.

**Value Table:**

| Value Name | Number | Description |
|------------|--------|-------------|
| NOT_USED_STATUS | 0 | Default/unused value (protobuf convention) |
| NORMAL | 1 | Normal state or type |
| REVIEWED | 2 | Reviewed state or type |
| REVIEW_REQUESTED | 3 | Review Requested state or type |
| ADMIN_DELETED | 4 | Admin Deleted state or type |
| ADMIN_DELETED_CASCADE | 5 | Admin Deleted Cascade state or type |
| DELETED | 6 | Deleted state or type |
| DELETED_CASCADE | 7 | Deleted Cascade state or type |
| READ | 8 | Read state or type |
| REPLIED | 9 | Replied state or type |
| NEW_REPLY | 10 | New Reply state or type |

**Use Cases:**
- Setting status for items
- Filtering items by status in queries
- Enforcing business logic based on status

**Important Notes:**
- Values with `NOT_USED` prefix or number 0 follow protobuf conventions for default enum values and should not be actively used
- Only valid status values should be used in production code
- Status changes should be tracked in audit trails for compliance purposes

#### Reason {#reason}

The `Reason` enum defines the possible states or types for comment, allowing for classification and state management.

**Value Table:**

| Value Name | Number | Description |
|------------|--------|-------------|
| NONE | 0 | Default/unused value (protobuf convention) |
| SPAM | 1 | Spam state or type |
| ABUSIVE | 2 | Abusive state or type |
| INAPPROPRIATE | 3 | Inappropriate state or type |
| ILLEGAL | 4 | Illegal state or type |
| RESOLVED | 5 | Resolved state or type |

**Use Cases:**
- Setting reason for items
- Filtering items by reason in queries
- Enforcing business logic based on reason

**Important Notes:**
- Values with `NOT_USED` prefix or number 0 follow protobuf conventions for default enum values and should not be actively used
- Only valid reason values should be used in production code
- Reason changes should be tracked in audit trails for compliance purposes

#### SourceType {#sourcetype}

The `SourceType` enum defines the possible states or types for comment, allowing for classification and state management.

**Value Table:**

| Value Name | Number | Description |
|------------|--------|-------------|
| NOT_USED7 | 0 | Default/unused value (protobuf convention) |
| COMMENT_ID | 1 | Comment Id state or type |
| PROPOSAL_ID | 2 | Proposal Id state or type |
| DENOM_ID | 3 | Denom Id state or type |
| SUPPORT_TICKET_ID | 4 | Support Ticket Id state or type |
| COMMUNITY_POST_ID | 5 | Community Post Id state or type |
| FAQ_ID | 6 | Faq Id state or type |

**Use Cases:**
- Setting sourcetype for items
- Filtering items by sourcetype in queries
- Enforcing business logic based on sourcetype

**Important Notes:**
- Values with `NOT_USED` prefix or number 0 follow protobuf conventions for default enum values and should not be actively used
- Only valid sourcetype values should be used in production code
- SourceType changes should be tracked in audit trails for compliance purposes

## Version Information

This documentation corresponds to the Protocol Buffer definitions in `comment.proto`. The proto file(s) use `proto3` syntax. When referencing this documentation, ensure that the version of the proto files matches the version of the generated code and API implementations you are using.

## Support

For additional information and support:
- See `README.md` for project setup, installation, and usage instructions
- Refer to the Protocol Buffer definitions in `comment.proto` for the authoritative source of truth
- Check the imported utility libraries for details on related types:
  - `sologenic/com-fs-utils-lib/models/metadata/metadata.proto`
