/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import _m0 from "protobufjs/minimal";
import { BaseRequest, Comment, Comments, Counts, Order } from "./comment";
import { Empty } from "./google/protobuf/Empty";
export declare const protobufPackage = "comment";
/**
 * Get the comments for:
 * - SourceType & Source
 * - List of commentIDs
 * - AccountID
 */
export interface UserCommentRequest {
    BaseRequest: BaseRequest | undefined;
    /** Pagination ID of the next comment as returned in the previous request */
    Offset?: number | undefined;
    /** The orderby instruction */
    Order?: Order | undefined;
}
export declare const UserCommentRequest: {
    encode(message: UserCommentRequest, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): UserCommentRequest;
    fromJSON(object: any): UserCommentRequest;
    toJSON(message: UserCommentRequest): unknown;
    create<I extends {
        BaseRequest?: {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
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
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_2 in Exclude<keyof I, keyof UserCommentRequest>]: never; }>(base?: I | undefined): UserCommentRequest;
    fromPartial<I_1 extends {
        BaseRequest?: {
            Network?: import("./sologenic/com-fs-utils-lib/models/metadata/metadata").Network | undefined;
            SourceType?: import("./comment").SourceType | undefined;
            Source?: string | undefined;
            AccountID?: string | undefined;
            CommentID?: string[] | undefined;
            OrganizationID?: string | undefined;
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
            CommentID?: (string[] & string[] & { [K_3 in Exclude<keyof I_1["BaseRequest"]["CommentID"], keyof string[]>]: never; }) | undefined;
            OrganizationID?: string | undefined;
        } & { [K_4 in Exclude<keyof I_1["BaseRequest"], keyof BaseRequest>]: never; }) | undefined;
        Offset?: number | undefined;
        Order?: Order | undefined;
    } & { [K_5 in Exclude<keyof I_1, keyof UserCommentRequest>]: never; }>(object: I_1): UserCommentRequest;
};
export type UserCommentServiceService = typeof UserCommentServiceService;
export declare const UserCommentServiceService: {
    readonly get: {
        readonly path: "/comment.UserCommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: UserCommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => UserCommentRequest;
        readonly responseSerialize: (value: Comments) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Comments;
    };
    readonly count: {
        readonly path: "/comment.UserCommentService/Count";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Counts) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Counts;
    };
    readonly upsert: {
        readonly path: "/comment.UserCommentService/Upsert";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: Comment) => Buffer;
        readonly requestDeserialize: (value: Buffer) => Comment;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
    readonly delete: {
        readonly path: "/comment.UserCommentService/Delete";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: BaseRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => BaseRequest;
        readonly responseSerialize: (value: Empty) => Buffer;
        readonly responseDeserialize: (value: Buffer) => Empty;
    };
};
export interface UserCommentServiceServer extends UntypedServiceImplementation {
    get: handleUnaryCall<UserCommentRequest, Comments>;
    count: handleUnaryCall<BaseRequest, Counts>;
    upsert: handleUnaryCall<Comment, Empty>;
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface UserCommentServiceClient extends Client {
    get(request: UserCommentRequest, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: UserCommentRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: UserCommentRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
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
export declare const UserCommentServiceClient: {
    new (address: string, credentials: ChannelCredentials, options?: Partial<ClientOptions>): UserCommentServiceClient;
    service: typeof UserCommentServiceService;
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
