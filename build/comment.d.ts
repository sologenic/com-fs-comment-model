import _m0 from "protobufjs/minimal";
import { MetaData, Network } from "./sologenic/com-fs-utils-lib/models/metadata/metadata";
export declare const protobufPackage = "comment";
export declare enum Order {
    NOT_USED = 0,
    DATE_DESC = 1,
    POPULARITY_DESC = 2,
    UNRECOGNIZED = -1
}
export declare function orderFromJSON(object: any): Order;
export declare function orderToJSON(object: Order): string;
export declare enum Status {
    NOT_USED_STATUS = 0,
    NORMAL = 1,
    REVIEWED = 2,
    REVIEW_REQUESTED = 3,
    ADMIN_DELETED = 4,
    ADMIN_DELETED_CASCADE = 5,
    /** DELETED - Deleted by user or moderator */
    DELETED = 6,
    /** DELETED_CASCADE - Deleted by moderator and all children are deleted as well */
    DELETED_CASCADE = 7,
    /** READ - Read by admin */
    READ = 8,
    /** REPLIED - Replied by admin */
    REPLIED = 9,
    /** NEW_REPLY - New reply by the original commenter, signaling that the ticket requires further attention or action */
    NEW_REPLY = 10,
    UNRECOGNIZED = -1
}
export declare function statusFromJSON(object: any): Status;
export declare function statusToJSON(object: Status): string;
export declare enum Reason {
    NONE = 0,
    SPAM = 1,
    ABUSIVE = 2,
    INAPPROPRIATE = 3,
    ILLEGAL = 4,
    RESOLVED = 5,
    UNRECOGNIZED = -1
}
export declare function reasonFromJSON(object: any): Reason;
export declare function reasonToJSON(object: Reason): string;
export declare enum SourceType {
    /** NOT_USED7 - Need unique enum values for proto (C requirement, we don't use C) */
    NOT_USED7 = 0,
    COMMENT_ID = 1,
    PROPOSAL_ID = 2,
    DENOM_ID = 3,
    SUPPORT_TICKET_ID = 4,
    COMMUNITY_POST_ID = 5,
    FAQ_ID = 6,
    UNRECOGNIZED = -1
}
export declare function sourceTypeFromJSON(object: any): SourceType;
export declare function sourceTypeToJSON(object: SourceType): string;
export interface Comment {
    CommentID: string;
    AccountID: string;
    MetaData?: MetaData | undefined;
    /** The ID where the reply is on. Can be an NFT, etc, but can also be a comment thus making a tree of comments possible */
    Source: string;
    /** The item where the reply is on. Can be an NFT, etc, but can also be a comment */
    SourceType: SourceType;
    /** @inject_tags: datastore:",noindex" */
    Content: string;
    /** The root object ID (first non comment ID in the thread) */
    Root: string;
    /** The root comment type (first non comment type in the thread) */
    RootType: SourceType;
    /** The organization ID of the comment */
    OrganizationID: string;
    /** Open list of tags (e.g., support ticket categories, etc.) */
    Tags: string[];
    /** Files attached to the comment */
    Files: File[];
    /** @inject_tags: datastore:",noindex" */
    EnglishTranslation?: string | undefined;
    /**
     * This comment is for the field above (EnglishTranslation). Any translation to english will be stored here, for easy access.
     * If not present, is probably that the content is already in English
     * @inject_tags: datastore:",noindex"
     */
    UserTranslation?: string | undefined;
    Status: Status;
    Reason: Reason;
    Reporter: string;
    /** Requester of the deletion of this comment, required for ownership checks and process decoupling */
    DeletionAccount: string;
}
export interface File {
    /** The reference to the file */
    Reference: string;
    Extension: string;
    /** User defined name of the file, used as a "description" and not to reference the file */
    Name?: string | undefined;
}
/** Supports the return of a tree of comments */
export interface Comments {
    CommentResult: CommentResult[];
}
/**
 * Provides pagination per returned set of comments to prevent potential overload of many comments due to retrieving
 * the comments by a list of commentIDs
 */
export interface CommentResult {
    Comments: Comment[];
    /** The ID of the next offset if there are more comments for the given select filter */
    Offset?: number | undefined;
}
export interface CommentID {
    CommentID: string;
    Network?: Network | undefined;
    Offset?: number | undefined;
}
export interface Count {
    Count: number;
    CommentID: string;
}
export interface Counts {
    Counts: Count[];
}
export interface BaseRequest {
    Network?: Network | undefined;
    SourceType?: SourceType | undefined;
    Source?: string | undefined;
    AccountID?: string | undefined;
    CommentID: string[];
    OrganizationID?: string | undefined;
    /** Source types to be excluded from query results due to user permission restrictions */
    SensitiveSourceTypes: SourceType[];
}
export interface CommentRequest {
    BaseRequest: BaseRequest | undefined;
    AdminRequest?: AdminRequest | undefined;
    /** Pagination ID of the next comment as returned in the previous request */
    Offset?: number | undefined;
    /** The orderby instruction */
    Order?: Order | undefined;
}
export interface AdminRequest {
    /** The status filter */
    Status?: Status | undefined;
    Reporter?: string | undefined;
}
export declare const Comment: {
    encode(message: Comment, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Comment;
    fromJSON(object: any): Comment;
    toJSON(message: Comment): unknown;
    create<I extends {
        CommentID?: string | undefined;
        AccountID?: string | undefined;
        MetaData?: {
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } | undefined;
        Source?: string | undefined;
        SourceType?: SourceType | undefined;
        Content?: string | undefined;
        Root?: string | undefined;
        RootType?: SourceType | undefined;
        OrganizationID?: string | undefined;
        Tags?: string[] | undefined;
        Files?: {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[] | undefined;
        EnglishTranslation?: string | undefined;
        UserTranslation?: string | undefined;
        Status?: Status | undefined;
        Reason?: Reason | undefined;
        Reporter?: string | undefined;
        DeletionAccount?: string | undefined;
    } & {
        CommentID?: string | undefined;
        AccountID?: string | undefined;
        MetaData?: ({
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } & {
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } & { [K in Exclude<keyof I["MetaData"], keyof MetaData>]: never; }) | undefined;
        Source?: string | undefined;
        SourceType?: SourceType | undefined;
        Content?: string | undefined;
        Root?: string | undefined;
        RootType?: SourceType | undefined;
        OrganizationID?: string | undefined;
        Tags?: (string[] & string[] & { [K_1 in Exclude<keyof I["Tags"], keyof string[]>]: never; }) | undefined;
        Files?: ({
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[] & ({
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        } & {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        } & { [K_2 in Exclude<keyof I["Files"][number], keyof File>]: never; })[] & { [K_3 in Exclude<keyof I["Files"], keyof {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[]>]: never; }) | undefined;
        EnglishTranslation?: string | undefined;
        UserTranslation?: string | undefined;
        Status?: Status | undefined;
        Reason?: Reason | undefined;
        Reporter?: string | undefined;
        DeletionAccount?: string | undefined;
    } & { [K_4 in Exclude<keyof I, keyof Comment>]: never; }>(base?: I | undefined): Comment;
    fromPartial<I_1 extends {
        CommentID?: string | undefined;
        AccountID?: string | undefined;
        MetaData?: {
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } | undefined;
        Source?: string | undefined;
        SourceType?: SourceType | undefined;
        Content?: string | undefined;
        Root?: string | undefined;
        RootType?: SourceType | undefined;
        OrganizationID?: string | undefined;
        Tags?: string[] | undefined;
        Files?: {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[] | undefined;
        EnglishTranslation?: string | undefined;
        UserTranslation?: string | undefined;
        Status?: Status | undefined;
        Reason?: Reason | undefined;
        Reporter?: string | undefined;
        DeletionAccount?: string | undefined;
    } & {
        CommentID?: string | undefined;
        AccountID?: string | undefined;
        MetaData?: ({
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } & {
            Network?: Network | undefined;
            UpdatedAt?: Date | undefined;
            CreatedAt?: Date | undefined;
            UpdatedByAccount?: string | undefined;
        } & { [K_5 in Exclude<keyof I_1["MetaData"], keyof MetaData>]: never; }) | undefined;
        Source?: string | undefined;
        SourceType?: SourceType | undefined;
        Content?: string | undefined;
        Root?: string | undefined;
        RootType?: SourceType | undefined;
        OrganizationID?: string | undefined;
        Tags?: (string[] & string[] & { [K_6 in Exclude<keyof I_1["Tags"], keyof string[]>]: never; }) | undefined;
        Files?: ({
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[] & ({
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        } & {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        } & { [K_7 in Exclude<keyof I_1["Files"][number], keyof File>]: never; })[] & { [K_8 in Exclude<keyof I_1["Files"], keyof {
            Reference?: string | undefined;
            Extension?: string | undefined;
            Name?: string | undefined;
        }[]>]: never; }) | undefined;
        EnglishTranslation?: string | undefined;
        UserTranslation?: string | undefined;
        Status?: Status | undefined;
        Reason?: Reason | undefined;
        Reporter?: string | undefined;
        DeletionAccount?: string | undefined;
    } & { [K_9 in Exclude<keyof I_1, keyof Comment>]: never; }>(object: I_1): Comment;
};
export declare const File: {
    encode(message: File, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): File;
    fromJSON(object: any): File;
    toJSON(message: File): unknown;
    create<I extends {
        Reference?: string | undefined;
        Extension?: string | undefined;
        Name?: string | undefined;
    } & {
        Reference?: string | undefined;
        Extension?: string | undefined;
        Name?: string | undefined;
    } & { [K in Exclude<keyof I, keyof File>]: never; }>(base?: I | undefined): File;
    fromPartial<I_1 extends {
        Reference?: string | undefined;
        Extension?: string | undefined;
        Name?: string | undefined;
    } & {
        Reference?: string | undefined;
        Extension?: string | undefined;
        Name?: string | undefined;
    } & { [K_1 in Exclude<keyof I_1, keyof File>]: never; }>(object: I_1): File;
};
export declare const Comments: {
    encode(message: Comments, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Comments;
    fromJSON(object: any): Comments;
    toJSON(message: Comments): unknown;
    create<I extends {
        CommentResult?: {
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[] | undefined;
    } & {
        CommentResult?: ({
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[] & ({
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        } & {
            Comments?: ({
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] & ({
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            } & {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: ({
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } & {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } & { [K in Exclude<keyof I["CommentResult"][number]["Comments"][number]["MetaData"], keyof MetaData>]: never; }) | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: (string[] & string[] & { [K_1 in Exclude<keyof I["CommentResult"][number]["Comments"][number]["Tags"], keyof string[]>]: never; }) | undefined;
                Files?: ({
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] & ({
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                } & {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                } & { [K_2 in Exclude<keyof I["CommentResult"][number]["Comments"][number]["Files"][number], keyof File>]: never; })[] & { [K_3 in Exclude<keyof I["CommentResult"][number]["Comments"][number]["Files"], keyof {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[]>]: never; }) | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            } & { [K_4 in Exclude<keyof I["CommentResult"][number]["Comments"][number], keyof Comment>]: never; })[] & { [K_5 in Exclude<keyof I["CommentResult"][number]["Comments"], keyof {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[]>]: never; }) | undefined;
            Offset?: number | undefined;
        } & { [K_6 in Exclude<keyof I["CommentResult"][number], keyof CommentResult>]: never; })[] & { [K_7 in Exclude<keyof I["CommentResult"], keyof {
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[]>]: never; }) | undefined;
    } & { [K_8 in Exclude<keyof I, "CommentResult">]: never; }>(base?: I | undefined): Comments;
    fromPartial<I_1 extends {
        CommentResult?: {
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[] | undefined;
    } & {
        CommentResult?: ({
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[] & ({
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        } & {
            Comments?: ({
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] & ({
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            } & {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: ({
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } & {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } & { [K_9 in Exclude<keyof I_1["CommentResult"][number]["Comments"][number]["MetaData"], keyof MetaData>]: never; }) | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: (string[] & string[] & { [K_10 in Exclude<keyof I_1["CommentResult"][number]["Comments"][number]["Tags"], keyof string[]>]: never; }) | undefined;
                Files?: ({
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] & ({
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                } & {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                } & { [K_11 in Exclude<keyof I_1["CommentResult"][number]["Comments"][number]["Files"][number], keyof File>]: never; })[] & { [K_12 in Exclude<keyof I_1["CommentResult"][number]["Comments"][number]["Files"], keyof {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[]>]: never; }) | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            } & { [K_13 in Exclude<keyof I_1["CommentResult"][number]["Comments"][number], keyof Comment>]: never; })[] & { [K_14 in Exclude<keyof I_1["CommentResult"][number]["Comments"], keyof {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[]>]: never; }) | undefined;
            Offset?: number | undefined;
        } & { [K_15 in Exclude<keyof I_1["CommentResult"][number], keyof CommentResult>]: never; })[] & { [K_16 in Exclude<keyof I_1["CommentResult"], keyof {
            Comments?: {
                CommentID?: string | undefined;
                AccountID?: string | undefined;
                MetaData?: {
                    Network?: Network | undefined;
                    UpdatedAt?: Date | undefined;
                    CreatedAt?: Date | undefined;
                    UpdatedByAccount?: string | undefined;
                } | undefined;
                Source?: string | undefined;
                SourceType?: SourceType | undefined;
                Content?: string | undefined;
                Root?: string | undefined;
                RootType?: SourceType | undefined;
                OrganizationID?: string | undefined;
                Tags?: string[] | undefined;
                Files?: {
                    Reference?: string | undefined;
                    Extension?: string | undefined;
                    Name?: string | undefined;
                }[] | undefined;
                EnglishTranslation?: string | undefined;
                UserTranslation?: string | undefined;
                Status?: Status | undefined;
                Reason?: Reason | undefined;
                Reporter?: string | undefined;
                DeletionAccount?: string | undefined;
            }[] | undefined;
            Offset?: number | undefined;
        }[]>]: never; }) | undefined;
    } & { [K_17 in Exclude<keyof I_1, "CommentResult">]: never; }>(object: I_1): Comments;
};
export declare const CommentResult: {
    encode(message: CommentResult, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CommentResult;
    fromJSON(object: any): CommentResult;
    toJSON(message: CommentResult): unknown;
    create<I extends {
        Comments?: {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[] | undefined;
        Offset?: number | undefined;
    } & {
        Comments?: ({
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[] & ({
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        } & {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: ({
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } & {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } & { [K in Exclude<keyof I["Comments"][number]["MetaData"], keyof MetaData>]: never; }) | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: (string[] & string[] & { [K_1 in Exclude<keyof I["Comments"][number]["Tags"], keyof string[]>]: never; }) | undefined;
            Files?: ({
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] & ({
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            } & {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            } & { [K_2 in Exclude<keyof I["Comments"][number]["Files"][number], keyof File>]: never; })[] & { [K_3 in Exclude<keyof I["Comments"][number]["Files"], keyof {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[]>]: never; }) | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        } & { [K_4 in Exclude<keyof I["Comments"][number], keyof Comment>]: never; })[] & { [K_5 in Exclude<keyof I["Comments"], keyof {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[]>]: never; }) | undefined;
        Offset?: number | undefined;
    } & { [K_6 in Exclude<keyof I, keyof CommentResult>]: never; }>(base?: I | undefined): CommentResult;
    fromPartial<I_1 extends {
        Comments?: {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[] | undefined;
        Offset?: number | undefined;
    } & {
        Comments?: ({
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[] & ({
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        } & {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: ({
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } & {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } & { [K_7 in Exclude<keyof I_1["Comments"][number]["MetaData"], keyof MetaData>]: never; }) | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: (string[] & string[] & { [K_8 in Exclude<keyof I_1["Comments"][number]["Tags"], keyof string[]>]: never; }) | undefined;
            Files?: ({
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] & ({
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            } & {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            } & { [K_9 in Exclude<keyof I_1["Comments"][number]["Files"][number], keyof File>]: never; })[] & { [K_10 in Exclude<keyof I_1["Comments"][number]["Files"], keyof {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[]>]: never; }) | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        } & { [K_11 in Exclude<keyof I_1["Comments"][number], keyof Comment>]: never; })[] & { [K_12 in Exclude<keyof I_1["Comments"], keyof {
            CommentID?: string | undefined;
            AccountID?: string | undefined;
            MetaData?: {
                Network?: Network | undefined;
                UpdatedAt?: Date | undefined;
                CreatedAt?: Date | undefined;
                UpdatedByAccount?: string | undefined;
            } | undefined;
            Source?: string | undefined;
            SourceType?: SourceType | undefined;
            Content?: string | undefined;
            Root?: string | undefined;
            RootType?: SourceType | undefined;
            OrganizationID?: string | undefined;
            Tags?: string[] | undefined;
            Files?: {
                Reference?: string | undefined;
                Extension?: string | undefined;
                Name?: string | undefined;
            }[] | undefined;
            EnglishTranslation?: string | undefined;
            UserTranslation?: string | undefined;
            Status?: Status | undefined;
            Reason?: Reason | undefined;
            Reporter?: string | undefined;
            DeletionAccount?: string | undefined;
        }[]>]: never; }) | undefined;
        Offset?: number | undefined;
    } & { [K_13 in Exclude<keyof I_1, keyof CommentResult>]: never; }>(object: I_1): CommentResult;
};
export declare const CommentID: {
    encode(message: CommentID, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CommentID;
    fromJSON(object: any): CommentID;
    toJSON(message: CommentID): unknown;
    create<I extends {
        CommentID?: string | undefined;
        Network?: Network | undefined;
        Offset?: number | undefined;
    } & {
        CommentID?: string | undefined;
        Network?: Network | undefined;
        Offset?: number | undefined;
    } & { [K in Exclude<keyof I, keyof CommentID>]: never; }>(base?: I | undefined): CommentID;
    fromPartial<I_1 extends {
        CommentID?: string | undefined;
        Network?: Network | undefined;
        Offset?: number | undefined;
    } & {
        CommentID?: string | undefined;
        Network?: Network | undefined;
        Offset?: number | undefined;
    } & { [K_1 in Exclude<keyof I_1, keyof CommentID>]: never; }>(object: I_1): CommentID;
};
export declare const Count: {
    encode(message: Count, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Count;
    fromJSON(object: any): Count;
    toJSON(message: Count): unknown;
    create<I extends {
        Count?: number | undefined;
        CommentID?: string | undefined;
    } & {
        Count?: number | undefined;
        CommentID?: string | undefined;
    } & { [K in Exclude<keyof I, keyof Count>]: never; }>(base?: I | undefined): Count;
    fromPartial<I_1 extends {
        Count?: number | undefined;
        CommentID?: string | undefined;
    } & {
        Count?: number | undefined;
        CommentID?: string | undefined;
    } & { [K_1 in Exclude<keyof I_1, keyof Count>]: never; }>(object: I_1): Count;
};
export declare const Counts: {
    encode(message: Counts, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Counts;
    fromJSON(object: any): Counts;
    toJSON(message: Counts): unknown;
    create<I extends {
        Counts?: {
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[] | undefined;
    } & {
        Counts?: ({
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[] & ({
            Count?: number | undefined;
            CommentID?: string | undefined;
        } & {
            Count?: number | undefined;
            CommentID?: string | undefined;
        } & { [K in Exclude<keyof I["Counts"][number], keyof Count>]: never; })[] & { [K_1 in Exclude<keyof I["Counts"], keyof {
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[]>]: never; }) | undefined;
    } & { [K_2 in Exclude<keyof I, "Counts">]: never; }>(base?: I | undefined): Counts;
    fromPartial<I_1 extends {
        Counts?: {
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[] | undefined;
    } & {
        Counts?: ({
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[] & ({
            Count?: number | undefined;
            CommentID?: string | undefined;
        } & {
            Count?: number | undefined;
            CommentID?: string | undefined;
        } & { [K_3 in Exclude<keyof I_1["Counts"][number], keyof Count>]: never; })[] & { [K_4 in Exclude<keyof I_1["Counts"], keyof {
            Count?: number | undefined;
            CommentID?: string | undefined;
        }[]>]: never; }) | undefined;
    } & { [K_5 in Exclude<keyof I_1, "Counts">]: never; }>(object: I_1): Counts;
};
export declare const BaseRequest: {
    encode(message: BaseRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): BaseRequest;
    fromJSON(object: any): BaseRequest;
    toJSON(message: BaseRequest): unknown;
    create<I extends {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        AccountID?: string | undefined;
        CommentID?: string[] | undefined;
        OrganizationID?: string | undefined;
        SensitiveSourceTypes?: SourceType[] | undefined;
    } & {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        AccountID?: string | undefined;
        CommentID?: (string[] & string[] & { [K in Exclude<keyof I["CommentID"], keyof string[]>]: never; }) | undefined;
        OrganizationID?: string | undefined;
        SensitiveSourceTypes?: (SourceType[] & SourceType[] & { [K_1 in Exclude<keyof I["SensitiveSourceTypes"], keyof SourceType[]>]: never; }) | undefined;
    } & { [K_2 in Exclude<keyof I, keyof BaseRequest>]: never; }>(base?: I | undefined): BaseRequest;
    fromPartial<I_1 extends {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        AccountID?: string | undefined;
        CommentID?: string[] | undefined;
        OrganizationID?: string | undefined;
        SensitiveSourceTypes?: SourceType[] | undefined;
    } & {
        Network?: Network | undefined;
        SourceType?: SourceType | undefined;
        Source?: string | undefined;
        AccountID?: string | undefined;
        CommentID?: (string[] & string[] & { [K_3 in Exclude<keyof I_1["CommentID"], keyof string[]>]: never; }) | undefined;
        OrganizationID?: string | undefined;
        SensitiveSourceTypes?: (SourceType[] & SourceType[] & { [K_4 in Exclude<keyof I_1["SensitiveSourceTypes"], keyof SourceType[]>]: never; }) | undefined;
    } & { [K_5 in Exclude<keyof I_1, keyof BaseRequest>]: never; }>(object: I_1): BaseRequest;
};
export declare const CommentRequest: {
    encode(message: CommentRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CommentRequest;
    fromJSON(object: any): CommentRequest;
    toJSON(message: CommentRequest): unknown;
    create<I extends {
        BaseRequest?: {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: SourceType[] | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: SourceType[] | undefined;
        } & {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: (string[] & string[] & { [K in Exclude<keyof I["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: (SourceType[] & SourceType[] & { [K_1 in Exclude<keyof I["BaseRequest"]["SensitiveSourceTypes"], keyof SourceType[]>]: never; }) | undefined;
        } & { [K_2 in Exclude<keyof I["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_3 in Exclude<keyof I["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_4 in Exclude<keyof I, keyof CommentRequest>]: never; }>(base?: I | undefined): CommentRequest;
    fromPartial<I_1 extends {
        BaseRequest?: {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: SourceType[] | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: SourceType[] | undefined;
        } & {
            Network?: Network | undefined;
            SourceType?: SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: (string[] & string[] & { [K_5 in Exclude<keyof I_1["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
            OrganizationID?: string | undefined;
            SensitiveSourceTypes?: (SourceType[] & SourceType[] & { [K_6 in Exclude<keyof I_1["BaseRequest"]["SensitiveSourceTypes"], keyof SourceType[]>]: never; }) | undefined;
        } & { [K_7 in Exclude<keyof I_1["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_8 in Exclude<keyof I_1["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_9 in Exclude<keyof I_1, keyof CommentRequest>]: never; }>(object: I_1): CommentRequest;
};
export declare const AdminRequest: {
    encode(message: AdminRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): AdminRequest;
    fromJSON(object: any): AdminRequest;
    toJSON(message: AdminRequest): unknown;
    create<I extends {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & { [K in Exclude<keyof I, keyof AdminRequest>]: never; }>(base?: I | undefined): AdminRequest;
    fromPartial<I_1 extends {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & {
        Status?: Status | undefined;
        Reporter?: string | undefined;
    } & { [K_1 in Exclude<keyof I_1, keyof AdminRequest>]: never; }>(object: I_1): AdminRequest;
};
type Builtin = Date | Function | Uint8Array | string | number | boolean | undefined;
export type DeepPartial<T> = T extends Builtin ? T : T extends globalThis.Array<infer U> ? globalThis.Array<DeepPartial<U>> : T extends ReadonlyArray<infer U> ? ReadonlyArray<DeepPartial<U>> : T extends {} ? {
    [K in keyof T]?: DeepPartial<T[K]>;
} : Partial<T>;
type KeysOfUnion<T> = T extends T ? keyof T : never;
export type Exact<P, I extends P> = P extends Builtin ? P : P & {
    [K in keyof P]: Exact<P[K], I[K]>;
} & {
    [K in Exclude<keyof I, KeysOfUnion<P>>]: never;
};
export {};
