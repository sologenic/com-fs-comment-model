/// <reference types="node" />
/// <reference types="node" />
import { type CallOptions, ChannelCredentials, Client, type ClientOptions, type ClientUnaryCall, type handleUnaryCall, Metadata, type ServiceError, type UntypedServiceImplementation } from "@grpc/grpc-js";
import { BaseRequest, Comment, CommentRequest, Comments, Counts } from "./comment";
import { Empty } from "./google/protobuf/Empty";
export declare const protobufPackage = "comment";
export type AdminCommentServiceService = typeof AdminCommentServiceService;
export declare const AdminCommentServiceService: {
    /** No source type limitation for admin */
    readonly get: {
        readonly path: "/comment.AdminCommentService/Get";
        readonly requestStream: false;
        readonly responseStream: false;
        readonly requestSerialize: (value: CommentRequest) => Buffer;
        readonly requestDeserialize: (value: Buffer) => CommentRequest;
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
    get: handleUnaryCall<CommentRequest, Comments>;
    count: handleUnaryCall<BaseRequest, Counts>;
    upsert: handleUnaryCall<Comment, Empty>;
    delete: handleUnaryCall<BaseRequest, Empty>;
}
export interface AdminCommentServiceClient extends Client {
    /** No source type limitation for admin */
    get(request: CommentRequest, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
    get(request: CommentRequest, metadata: Metadata, options: Partial<CallOptions>, callback: (error: ServiceError | null, response: Comments) => void): ClientUnaryCall;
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
