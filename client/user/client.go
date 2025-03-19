/*
The client package provides:
- Initialization of the nft_store service client

The config:
- Parses the config as provided to the app
- Can only parse the config parts relevant to this middleware
- Depends on providing the config as environment variables so that init() can run independent per component and no coordination is required

Required environment variables:
- COMMENT_STORE: "localhost:50051" (port is required as part of the syntax)

Service fails (with panic) to initialize if the environment variable is not set.
*/
package user

import (
	"context"

	grpcdef "github.com/sologenic/com-fs-comment-model"
	grpcclient "github.com/sologenic/com-fs-utils-lib/go/grpc-client"
)

const endpoint = "COMMENT_STORE"

var (
	client     grpcdef.UserCommentServiceClient
	grpcClient *grpcclient.GRPCClient
)

func initClient() {
	grpcClient = grpcclient.InitClient(endpoint)
	cl := grpcdef.NewUserCommentServiceClient(grpcClient.Conn)
	client = cl
}

func Client() grpcdef.UserCommentServiceClient {
	if client == nil {
		initClient()
	}
	return client
}

func AuthCtx(ctx context.Context) context.Context {
	if grpcClient == nil {
		initClient()
	}
	return grpcClient.AuthCtx(ctx)
}
