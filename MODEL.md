# Comment Documentation

## Table of Contents

- [comment.proto](#comment)

## Overview

The Comment provides data structures and definitions for managing comment within the system.

## comment.proto {#comment}

### Package Information

- **Package Name**: `comment`
- **Go Package Path**: `github.com/sologenic/com-fs-comment-model;comment`

### Overview

The `comment.proto` file defines the Comment model.

### Messages

#### Comment

**Field Table:**

| Field Name | Type | Number | Description |
|------------|------|--------|-------------|
| SourceType | `SourceType` | 5 |  |
| Content | `string` | 6 |  |
| Root | `string` | 7 |  |
| RootType | `SourceType` | 8 |  |
| OrganizationID | `string` | 9 |  |
| Tags | `string` | 10 |  |
| Files | `File` | 11 |  |
| EnglishTranslation | `string` | 12 |  |
| UserTranslation | `string` | 13 |  |
| Status | `Status` | 50 |  |
| Reason | `Reason` | 51 |  |
| Reporter | `string` | 52 |  |
| DeletionAccount | `string` | 53 |  |

#### File

**Field Table:**

| Field Name | Type | Number | Description |
|------------|------|--------|-------------|
| Reference | `string` | 1 |  |
| Extension | `string` | 2 |  |
| Name | `string` | 3 |  |

#### Comments

No fields defined.

## Version Information

This documentation corresponds to the current version of the proto files in this repository.

## Support

For more information, see:
- README.md in this repository
- Protocol Buffer documentation
