/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import _m0 from "protobufjs/minimal";
import { BaseRequest, Comment, Comments, Counts, Order, Status } from "./comment";
import { Empty } from "./google/protobuf/Empty";
export declare const protobufPackage = "comment";
export interface AdminCommentRequest {
    BaseRequest: BaseRequest | undefined;
    AdminRequest: AdminRequest | undefined;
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
export declare const AdminCommentRequest: {
    encode(message: AdminCommentRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): AdminCommentRequest;
    fromJSON(object: any): AdminCommentRequest;
    toJSON(message: AdminCommentRequest): unknown;
    create<I extends {
        BaseRequest?: {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
        } & {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: (string[] & string[] & { [K in Exclude<keyof I["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
            OrganizationID?: string | undefined;
        } & { [K_1 in Exclude<keyof I["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_2 in Exclude<keyof I["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_3 in Exclude<keyof I, keyof AdminCommentRequest>]: never; }>(base?: I | undefined): AdminCommentRequest;
    fromPartial<I_1 extends {
        BaseRequest?: {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
        } | undefined;
        AdminRequest?: {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & {
        BaseRequest?: ({
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
        } & {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: (string[] & string[] & { [K_4 in Exclude<keyof I_1["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
            OrganizationID?: string | undefined;
        } & { [K_5 in Exclude<keyof I_1["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        AdminRequest?: ({
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & {
            Status?: Status | undefined;
            Reporter?: string | undefined;
        } & { [K_6 in Exclude<keyof I_1["AdminRequest"], keyof AdminRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_7 in Exclude<keyof I_1, keyof AdminCommentRequest>]: never; }>(object: I_1): AdminCommentRequest;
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
export type AdminCommentServiceService = typeof AdminCommentServiceService;
export declare const AdminCommentServiceService: {
    /** No source type limitation for admin */
    readonly get: {
        readonly path: "/comment.AdminCommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: AdminCommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => AdminCommentRequest;
        readonly responseSerialize: (value: Comments) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Comments;
    };
    readonly count: {
        readonly path: "/comment.AdminCommentService/Count";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Counts) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Counts;
    };
    readonly upsert: {
        readonly path: "/comment.AdminCommentService/Upsert";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: Comment) => Buffer;
        readonly requestDeserialize: (value: Buffer) => Comment;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
    readonly delete: {
        readonly path: "/comment.AdminCommentService/Delete";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
};
export interface AdminCommentServiceServer extends UntypedServiceImplementation {
    /** No source type limitation for admin */
    get: handleUnaryCall<AdminCommentRequest, Comments>;
    count: handleUnaryCall<BaseRequest, Counts>;
    upsert: handleUnaryCall<Comment, Empty>;
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface AdminCommentServiceClient extends Client {
    /** No source type limitation for admin */
    get(request: AdminCommentRequest, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: AdminCommentRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: AdminCommentRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    count(request: BaseRequest, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    count(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Counts) => void): ClientUnaryCall;
    upsert(request: Comment, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    upsert(request: Comment, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
    delete(request: BaseRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Empty) => void): ClientUnaryCall;
}
export declare const AdminCommentServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): AdminCommentServiceClient;
    service: typeof AdminCommentServiceService;
    serviceName: string;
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
